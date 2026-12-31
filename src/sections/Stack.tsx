import { useEffect, useMemo, useRef, useState } from 'react'
import SplitHeading from '../components/SplitHeading'
import { LeafLink } from '../components/Transition'
import { between, coverLength, easeInCubic, leafClip } from '../lib/leaf'
import { gsap, reducedMotion, useProgress } from '../lib/motion'
import { backing, paint as gradient } from '../lib/palette'
import { projects, skills } from '../resume'
import SkillLogo from '../SkillLogo'

/*
 * The stack is drawn as one leaf lying on its side. Each group of technologies is a side vein,
 * and each technology sits on its vein. Units below are for a 1400 by 860 drawing.
 */
const WIDTH = 1400
const HEIGHT = 860
const LEAF = 1300
const RIB = HEIGHT / 2
const PITCH = 29

type Vein = { name: string; start: number; lean: number; up: boolean; before?: boolean }
const veins: Vein[] = [
  { name: 'AI Tools', start: 0.17, lean: 1.1, up: true },
  { name: 'Front-End & Mobile', start: 0.36, lean: 0.9, up: true },
  { name: 'Tools, Testing & Platforms', start: 0.62, lean: 0.9, up: true, before: true },
  { name: 'Databases', start: 0.2, lean: 1.05, up: false },
  { name: 'Back End & Security', start: 0.37, lean: 0.9, up: false },
  { name: 'Programming Languages', start: 0.63, lean: 0.9, up: false, before: true },
]

/** Names that appear differently in the project notes. */
const aliases: Record<string, string> = { 'REST APIs': 'REST', 'JWT Authentication': 'JWT' }

function projectsUsing(skill: string) {
  const word = aliases[skill] ?? skill
  return projects.filter(project =>
    project.stack.split(', ').includes(word) || (word.length > 2 && !['React', 'Java', 'Git'].includes(word) && project.contributions.some(text => new RegExp(`\\b${word.replace('.', '\\.')}\\b`).test(text))))
}

function SkillNote({ skill }: { skill: string | null }) {
  const used = useMemo(() => (skill ? projectsUsing(skill) : []), [skill])
  if (!skill) return <p className="max-w-[24ch] text-lg leading-snug">Pick a technology to see which projects I used it in.</p>
  return (
    <div className="flex items-start gap-4">
      <span className="grid size-14 shrink-0 place-items-center rounded-[1.2rem_0.25rem] bg-white [&_svg]:size-8"><SkillLogo name={skill} className="size-8" /></span>
      <div>
        <p className="text-xl font-semibold">{skill}</p>
        {used.length ? (
          <p className="leading-snug">
            Used in{' '}
            {used.map((project, index) => (
              <span key={project.slug}>
                {index > 0 && (index === used.length - 1 ? ' and ' : ', ')}
                <LeafLink to={`/projects/${project.slug}`} color={project.color} className="vein-link">{project.name}</LeafLink>
              </span>
            ))}
          </p>
        ) : <p className="max-w-[24ch] leading-snug">Part of my toolkit, outside these projects.</p>}
      </div>
    </div>
  )
}

export default function Stack() {
  const wrapper = useRef<HTMLElement>(null)
  const leaf = useRef<HTMLDivElement>(null)
  const drawing = useRef<HTMLDivElement>(null)
  const notes = useRef<HTMLDivElement>(null)
  const [skill, setSkill] = useState<string | null>(null)
  const [scale, setScale] = useState(1)
  const [wide, setWide] = useState(true)
  const size = useRef({ scale: 1, wide: true })
  const progress = useRef(0)

  const paint = (value: number) => {
    progress.current = value
    const { scale: ratio, wide: large } = size.current
    const width = document.documentElement.clientWidth
    const height = window.innerHeight
    const opening = reducedMotion ? 1 : between(value, 0, 0.3)
    const closing = reducedMotion ? 0 : easeInCubic(between(value, 0.6, 0.97))
    const rest = large ? LEAF * ratio : Math.min(width * 1.25, height * 0.8)
    // The outline is centred on its widest point, so shift it to sit in the middle of the drawing.
    const restX = large ? width / 2 + (0.62 - 0.5) * rest : width / 2
    const restY = large ? height / 2 + 24 : height / 2
    const eased = 1 - (1 - opening) ** 3
    const element = leaf.current
    if (!element) return
    element.style.clipPath = closing === 1 ? 'none' : leafClip({
      x: restX + (width / 2 - restX) * closing,
      y: restY + (1 - eased) * height * 0.5,
      length: rest * (0.55 + 0.45 * eased) + (coverLength(width, height) - rest) * closing,
      rotation: large ? -Math.PI / 2 + (1 - eased) * 0.5 : (1 - eased) * 0.8 - closing * 0.4,
      flip: 0.25 + 0.75 * eased,
    })
    // The leaf turns as it grows: green, flame, then the bark of the next section.
    const turned = between(value, 0.5, 0.86)
    element.style.setProperty('--field', gsap.utils.interpolate(['#0d3b2c', '#0d3b2c', '#c23a20', '#38090f'], turned))
    element.style.setProperty('--glow-a', gsap.utils.interpolate(['#1f6d4b', '#1f6d4b', '#ee7a34', '#741824'], turned))
    element.style.setProperty('--glow-b', gsap.utils.interpolate(['#062419', '#062419', '#8c1c18', '#1c0408'], turned))
    if (drawing.current) {
      const shown = between(value, 0.2, 0.42)
      const gone = between(value, 0.56, 0.64)
      drawing.current.style.setProperty('--draw', reducedMotion ? '1' : String(shown))
      drawing.current.style.opacity = String(1 - gone)
      drawing.current.style.visibility = gone === 1 ? 'hidden' : 'visible'
    }
    if (notes.current) {
      const gone = between(value, 0.62, 0.72)
      notes.current.style.opacity = String(1 - gone)
      notes.current.style.visibility = gone === 1 ? 'hidden' : 'visible'
    }
    if (wrapper.current) {
      const covered = closing > 0.6
      wrapper.current.dataset.bg = covered ? 'var(--color-bark)' : 'var(--color-mist)'
      wrapper.current.dataset.fg = covered ? 'var(--color-sky)' : 'var(--color-canopy)'
    }
  }
  const track = useRef<HTMLDivElement>(null)
  useProgress(track, paint)

  useEffect(() => {
    const measure = () => {
      const width = document.documentElement.clientWidth
      const large = width >= 1100 && window.innerHeight >= 620
      const next = Math.min((width * 0.985) / WIDTH, (window.innerHeight - 64) / HEIGHT, 2.6)
      size.current = { scale: next, wide: large }
      setScale(next)
      setWide(large)
      paint(progress.current)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section ref={wrapper} id="stack" tabIndex={-1} aria-labelledby="stack-title" data-leaves="none" data-bg="var(--color-mist)" data-fg="var(--color-canopy)" className="-mt-px bg-mist text-canopy outline-none">
      {!wide && (
        <div className="field" style={gradient('var(--color-mist)')}>
        <div className="gutter pt-[12vh]">
          <SplitHeading id="stack-title" className="text-[clamp(3rem,13vw,7rem)]">What I build with</SplitHeading>
          <div className="sticky top-0 z-10 -mx-[max(1.25rem,3.4vw)] mt-8 flex min-h-28 items-center bg-linear-to-b from-mist from-70% to-transparent px-[max(1.25rem,3.4vw)] pt-3 pb-7" aria-live="polite"><SkillNote skill={skill} /></div>
          <div className="relative mt-6 space-y-12 border-l-[3px] border-canopy pb-10 pl-7">
            {skills.map(group => (
              <div key={group.name} className="relative">
                <svg aria-hidden="true" className="absolute top-3 -left-7 h-6 w-7" viewBox="0 0 28 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M0 0Q8 14 24 14" /></svg>
                <h3 className="display text-[1.7rem] leading-none">{group.name}</h3>
                <ul className="mt-2 flex flex-wrap gap-x-5">
                  {group.items.map(item => (
                    <li key={item}><button type="button" aria-pressed={skill === item} onClick={() => setSkill(item)} className="min-h-11 cursor-pointer text-lg aria-pressed:font-bold aria-pressed:underline aria-pressed:decoration-flame aria-pressed:decoration-[3px] aria-pressed:underline-offset-4">{item}</button></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        </div>
      )}

      {(wide || !reducedMotion) && (
        <div ref={track} className={`relative ${reducedMotion ? 'h-screen' : wide ? 'h-[380vh]' : 'h-[230vh]'}`} style={reducedMotion ? undefined : { background: backing('var(--color-mist)', 'var(--color-bark)') }}>
          <div className="screen-field sticky top-0 h-screen overflow-hidden" style={gradient('var(--color-mist)')}>
            <div ref={leaf} data-turning className="gradient-field absolute inset-0" />
            {wide && (
              <>
                <div ref={notes} className="absolute inset-0">
                  <h2 id="stack-title" className="display absolute top-[12vh] left-[3.4vw] text-[min(5.4vw,9.5vh)]">What I<br />build with</h2>
                  <div className="absolute bottom-[7vh] left-[3.4vw]" aria-live="polite"><SkillNote skill={skill} /></div>
                </div>
                <div
                  ref={drawing}
                  className="absolute top-1/2 left-1/2 text-sky [--draw:0]"
                  style={{ width: WIDTH, height: HEIGHT, transform: `translate(-50%, calc(-50% + 24px)) scale(${scale})` }}
                >
                  <svg aria-hidden="true" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="absolute inset-0 size-full" fill="none" stroke="currentColor" strokeLinecap="round">
                    <path d={`M0 ${RIB}H${50 + LEAF * 0.97}`} pathLength={1} strokeWidth="4" strokeDasharray="1" style={{ strokeDashoffset: 'calc(1 - var(--draw))' }} />
                    {veins.map(vein => {
                      const count = skills.find(group => group.name === vein.name)!.items.length
                      const rise = 24 + count * PITCH
                      const x = 50 + vein.start * LEAF
                      const y = vein.up ? RIB - rise : RIB + rise
                      return <path key={vein.name} d={`M${x} ${RIB}L${x + rise * vein.lean} ${y}`} pathLength={1} strokeWidth="2" strokeDasharray="1" style={{ strokeDashoffset: 'calc(1 - var(--draw))' }} opacity="0.7" />
                    })}
                  </svg>
                  {veins.map(vein => {
                    const group = skills.find(item => item.name === vein.name)!
                    return (
                      <div key={vein.name}>
                        <h3
                          className="display absolute text-[24px] leading-none whitespace-nowrap"
                          style={{
                            top: vein.up ? RIB - 38 : RIB + 12,
                            left: 50 + vein.start * LEAF + 52,
                            opacity: 'calc((var(--draw) - 0.3) * 3)',
                          }}
                        >
                          {vein.name}
                        </h3>
                        <ul>
                          {group.items.map((item, index) => {
                            const rise = 24 + (index + 1) * PITCH
                            const x = 50 + vein.start * LEAF + rise * vein.lean
                            return (
                              <li
                                key={item}
                                className="absolute"
                                style={{
                                  left: x,
                                  top: vein.up ? RIB - rise : RIB + rise,
                                  transform: `translate(${vein.before ? 'calc(-100% - 4px)' : '4px'}, -50%)`,
                                  opacity: `calc(var(--draw) * ${group.items.length + 3} - ${index + 2})`,
                                }}
                              >
                                <button
                                  type="button"
                                  onPointerEnter={() => setSkill(item)}
                                  onFocus={() => setSkill(item)}
                                  onClick={() => setSkill(item)}
                                  aria-pressed={skill === item}
                                  className="h-[29px] origin-left cursor-pointer rounded-[0.8rem_0.15rem] px-2.5 text-[17px] leading-none font-medium whitespace-nowrap transition-colors duration-200 aria-pressed:bg-sun aria-pressed:text-bark"
                                >
                                  {item}
                                </button>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
