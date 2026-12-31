import { useEffect, useRef, useState } from 'react'
import { LeafIcon } from '../components/Icons'
import SplitHeading from '../components/SplitHeading'
import { halfWidth } from '../lib/leaf'
import { gsap, reducedMotion, ScrollTrigger, useMotion } from '../lib/motion'
import { paint } from '../lib/palette'
import { education, experiences, supportAreas } from '../resume'

type Point = { x: number; y: number }

/** A stem that wanders between the entries, measured from where the buds actually are. It ends at the last one. */
function stemPath(buds: Point[]) {
  let path = `M${buds[0].x} 0`
  let from = { x: buds[0].x, y: 0 }
  for (const to of buds) {
    const bend = (to.y - from.y) / 2
    path += `C${from.x} ${from.y + bend} ${to.x} ${to.y - bend} ${to.x} ${to.y}`
    from = to
  }
  return path
}

/** The stem as evenly spaced points, so finding the leaf's place on it each frame is one lookup. */
function sampleStem(path: SVGPathElement) {
  const total = path.getTotalLength()
  const steps = Math.max(2, Math.ceil(total / 12))
  return Array.from({ length: steps + 1 }, (_, i) => path.getPointAtLength((total * i) / steps))
}

/** Where the stem is at height y: x, slant, and how far along it that is, 0 to 1. The stem only ever goes down. */
function stemAt(points: Point[], y: number) {
  let low = 0
  let high = points.length - 1
  while (high - low > 1) {
    const middle = (low + high) >> 1
    if (points[middle].y <= y) low = middle
    else high = middle
  }
  const a = points[low]
  const b = points[high]
  const t = b.y > a.y ? Math.min(1, Math.max(0, (y - a.y) / (b.y - a.y))) : 0
  return { x: a.x + (b.x - a.x) * t, slant: Math.atan2(b.x - a.x, b.y - a.y), along: (low + t) / (points.length - 1) }
}

/** Share of the screen height where the leaf reaches an entry, and how much further you scroll before it leaves. */
const ARRIVE = 0.45
const REST = 0.3

/** The leaf waits beside an entry while you read it, then travels down the stem to the next one. */
function leafTarget(buds: Point[], line: number, screen: number) {
  if (line <= buds[0].y) return Math.max(0, line)
  for (let i = 0; i < buds.length - 1; i++) {
    const to = buds[i + 1].y
    if (line >= to) continue
    const leave = buds[i].y + Math.min(screen * REST, (to - buds[i].y) / 2)
    return line <= leave ? buds[i].y : buds[i].y + ((line - leave) / (to - leave)) * (to - buds[i].y)
  }
  return buds[buds.length - 1].y
}

/** The trail: a wisp the shape of a leaf, stretched along the stem from where the leaf was to where it is. */
function wisp(points: Point[], tail: number, head: number, width: number) {
  const steps = 18
  let right = ''
  let left = ''
  for (let i = 0; i <= steps; i++) {
    const y = tail + ((head - tail) * i) / steps
    const { x } = stemAt(points, y)
    const w = width * halfWidth(i / steps) / 0.29
    right += `${i ? 'L' : 'M'}${(x + w).toFixed(1)} ${y.toFixed(1)}`
    left = `L${(x - w).toFixed(1)} ${y.toFixed(1)}${left}`
  }
  return `${right}${left}Z`
}

export default function Experience() {
  const section = useRef<HTMLElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const [stem, setStem] = useState({ path: '', width: 1, height: 1, buds: [] as Point[] })
  const measured = useRef(stem)
  measured.current = stem
  const points = useRef<Point[]>([])

  useEffect(() => {
    const element = list.current!
    const measure = () => {
      if (!element.offsetParent) return
      const box = element.getBoundingClientRect()
      const buds = [...element.querySelectorAll<HTMLElement>('[data-bud]')].map(bud => {
        // offset* ignores the bud's own animation.
        const parent = (bud.offsetParent as HTMLElement).getBoundingClientRect()
        return { x: parent.left - box.left + bud.offsetLeft, y: parent.top - box.top + bud.offsetTop + 6 }
      })
      setStem({ path: stemPath(buds), width: box.width, height: box.height, buds })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // The path is only measurable once React has drawn it.
  useEffect(() => {
    if (stem.path) points.current = sampleStem(path.current!)
  }, [stem])

  const cleanup = useRef(() => {})
  useEffect(() => () => cleanup.current(), [])

  useMotion(section, () => {
    const root = section.current!
    const line = root.querySelector<SVGPathElement>('[data-stem]')!
    const leaf = root.querySelector<HTMLElement>('[data-traveller]')!
    const trail = gsap.utils.toArray<SVGPathElement>('[data-trail]')
    const fade = root.querySelector('[data-trail-fade]')!
    let head = 0
    // Follows the leaf with a delay, so the trail stretches with speed and folds away when the leaf stops.
    let tail = 0
    let still = 0

    const follow = (_time: number, delta: number) => {
      const { buds } = measured.current
      if (!buds.length || points.current.length < 2) return
      const screen = window.innerHeight
      const dt = Math.min(delta, 60) / 1000
      const target = leafTarget(buds, screen * ARRIVE - root.getBoundingClientRect().top, screen)
      if (Math.abs(target - head) < 0.3 && Math.abs(head - tail) < 0.3) {
        if (++still > 3) return
      } else still = 0

      // After a long jump, start close enough that the journey stays on screen.
      const nearest = Math.min(target + screen * 0.7, Math.max(target - screen * 0.7, head))
      if (nearest !== head) head = tail = nearest
      head += (target - head) * (1 - Math.exp(-5 * dt))
      tail += (head - tail) * (1 - Math.exp(-1.8 * dt))

      const wide = window.innerWidth >= 1024
      const { x, slant, along } = stemAt(points.current, head)
      // Lean along the stem and sway while travelling. Settle into the resting pose beside an entry.
      const gap = Math.min(...buds.map(bud => Math.abs(bud.y - head)))
      const settled = Math.exp(-((gap / 130) ** 2))
      const moving = ((-slant * 180) / Math.PI) * 0.7 + Math.sin(head / 95) * (wide ? 24 : 9)
      const angle = moving + ((wide ? 50 : 12) - moving) * settled
      leaf.style.transform = `translate3d(${x.toFixed(1)}px,${(head - 6).toFixed(1)}px,0) rotate(${angle.toFixed(1)}deg) scale(${Math.min(1, head / 120).toFixed(3)})`
      leaf.style.opacity = '1'
      line.style.strokeDashoffset = String(1 - along)

      const shown = Math.min(1, Math.max(0, (Math.abs(head - tail) - 12) / 160)).toFixed(2)
      trail.forEach((path, i) => {
        path.style.opacity = shown
        if (shown !== '0.00') path.setAttribute('d', wisp(points.current, tail, head, (wide ? 25 : 14) * (i ? 0.45 : 1)))
      })
      fade.setAttribute('y1', tail.toFixed(1))
      fade.setAttribute('y2', head.toFixed(1))
    }
    // Only runs while the section is on screen.
    ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: self => { gsap.ticker.remove(follow); if (self.isActive) gsap.ticker.add(follow) },
    })
    cleanup.current = () => gsap.ticker.remove(follow)
    gsap.utils.toArray<HTMLElement>('[data-line]').forEach(line => {
      gsap.from(line, { y: 34, autoAlpha: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: line, start: 'top 88%', once: true } })
    })
  })

  const size = 'absolute left-0 h-24 w-14 origin-[0%_9%] lg:h-36 lg:w-20'
  // Marks where the stem meets an entry. With reduced motion a leaf simply rests there.
  const bud = (
    <div data-bud aria-hidden="true" className={`${size} top-1 rotate-12 lg:rotate-50`}>
      {reducedMotion && <LeafIcon className="h-full -translate-x-1/2 text-flame" veinColor="var(--color-sun)" />}
    </div>
  )

  return (
    <section ref={section} id="experience" tabIndex={-1} aria-label="Experience and education" data-leaves="bark" data-bg="var(--color-bark)" data-fg="var(--color-sky)" style={paint('var(--color-bark)')} className="field overflow-x-clip text-sky outline-none">
      <div ref={list} className="gutter pt-[16vh] pb-[10vh]">
        <svg aria-hidden="true" className="absolute inset-0 -z-1 size-full" viewBox={`0 0 ${stem.width} ${stem.height}`} preserveAspectRatio="none" fill="none">
          <path ref={path} data-stem d={stem.path} stroke="var(--color-flame)" strokeWidth="5" pathLength={1} strokeDasharray="1" strokeDashoffset={reducedMotion ? 0 : 1} />
          {!reducedMotion && <>
            <linearGradient id="trail-fade" data-trail-fade gradientUnits="userSpaceOnUse" x1="0" x2="0">
              <stop offset="0" stopColor="var(--color-flame)" stopOpacity="0" />
              <stop offset="0.6" stopColor="var(--color-flame)" stopOpacity="0.3" />
              <stop offset="1" stopColor="var(--color-sun)" stopOpacity="0.75" />
            </linearGradient>
            <path data-trail fill="url(#trail-fade)" opacity={0} />
            <path data-trail fill="url(#trail-fade)" opacity={0} />
          </>}
        </svg>
        {!reducedMotion && (
          <div aria-hidden="true" className="pointer-events-none absolute! inset-0 -z-1!">
            <div data-traveller className={`${size} top-0 opacity-0 will-change-transform`}>
              <LeafIcon className="h-full -translate-x-1/2 text-flame" veinColor="var(--color-sun)" />
            </div>
          </div>
        )}

        {experiences.map(job => (
          <article key={job.title} className="relative ml-3 pl-12 lg:ml-[24vw] lg:pl-28">
            {bud}
            <p className="text-lg font-medium text-sun">{job.dates}</p>
            <SplitHeading className="mt-4 text-[clamp(2.7rem,7.4vw,8.6rem)]">{job.title}</SplitHeading>
            <p className="mt-5 text-xl font-medium">{job.company}, {job.location}</p>
            <div className="mt-14 grid gap-x-12 gap-y-8 lg:grid-cols-[2fr_1fr]">
              <ul className="space-y-7 text-[clamp(1.1rem,1.45vw,1.4rem)] leading-snug">
                {job.contributions.map(item => <li key={item} data-line>{item}</li>)}
              </ul>
              <div data-line>
                <h3 className="font-semibold text-sun">Day to day</h3>
                <ul className="mt-2 text-lg">{supportAreas.map(area => <li key={area}>{area}</li>)}</ul>
              </div>
            </div>
          </article>
        ))}

        {education.map(({ school, course, dates, distinction }, index) => (
          <article key={school} className={`relative mt-[18vh] ml-3 pl-12 lg:pl-28 ${index % 2 ? 'lg:ml-[6vw]' : 'lg:ml-[15vw]'}`}>
            {bud}
            <p className="text-lg font-medium text-sun">{dates}</p>
            <SplitHeading className="mt-4 max-w-[15ch] text-[clamp(2.2rem,5vw,5.8rem)]">{school}</SplitHeading>
            <p data-line className="mt-5 max-w-[44ch] text-xl">{course}. {distinction}.</p>
          </article>
        ))}
      </div>
    </section>
  )
}
