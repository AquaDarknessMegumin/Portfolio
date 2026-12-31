import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons'
import { LeafLink, useGo } from '../components/Transition'
import { between, fallingPose, leafClip } from '../lib/leaf'
import { backing, paint } from '../lib/palette'
import { finePointer, gsap, reducedMotion, useProgress } from '../lib/motion'
import { projects } from '../resume'
import type { Project } from '../resume'

const featured = projects.filter(project => project.featured)
/** Screens of scrolling given to each change of project. */
const STEP = 1.7

/** Each project composes its own screen; only the content is shared. */
const compositions: Record<string, { figure: string; title: string; text: string }> = {
  'g-events': {
    figure: 'top-[13%] right-[5vw] left-[5vw] wide:top-[15%] wide:right-[4vw] wide:left-auto wide:w-[min(60vw,96vh)] wide:rotate-3 max-sm:top-[11%] short:right-[4vw] short:left-auto short:top-1/2 short:-translate-y-1/2 short:w-[min(44vw,125vh)]',
    title: 'left-[4vw] bottom-[40%] text-[19vw] wide:bottom-[5vh] wide:left-[3vw] wide:text-[min(18.5vw,40vh)] max-sm:bottom-[45%] short:top-[12%] short:bottom-auto short:left-[4.6vw] short:right-auto short:text-[min(9vw,21vh)]',
    text: 'left-[5vw] right-[5vw] bottom-[6%] wide:top-[19%] wide:bottom-auto wide:left-[3.4vw] wide:right-auto wide:w-[27vw] max-sm:top-[56.5%] max-sm:bottom-auto short:top-[36%] short:bottom-auto short:left-[5vw] short:right-auto short:w-[42vw]',
  },
  'g-fitness': {
    figure: 'top-[11%] left-1/2 w-[min(38vw,17vh)] -translate-x-1/2 wide:top-[10%] wide:left-[82%] wide:w-[min(26vw,37vh)] wide:-rotate-6 max-sm:top-[8%] max-sm:w-[min(34vw,14.5vh)] short:top-[7%] short:left-[74%] short:w-[37vh]',
    title: 'left-[4vw] bottom-[39%] text-[18vw] wide:bottom-auto wide:top-[24%] wide:left-[2.6vw] wide:text-[min(15.8vw,40vh)] max-sm:bottom-[45%] short:top-[12%] short:bottom-auto short:left-[4.6vw] short:right-auto short:text-[min(9vw,21vh)]',
    text: 'left-[5vw] right-[5vw] bottom-[6%] wide:bottom-[8%] wide:left-[3.4vw] wide:right-auto wide:w-[33vw] max-sm:top-[56.5%] max-sm:bottom-auto short:top-[36%] short:bottom-auto short:left-[5vw] short:right-auto short:w-[42vw]',
  },
  dentease: {
    figure: 'top-[13%] left-[5vw] right-[5vw] wide:top-[14%] wide:right-auto wide:left-[3.4vw] wide:w-[min(58vw,94vh)] wide:-rotate-2 max-sm:top-[11%] short:right-[4vw] short:left-auto short:top-1/2 short:-translate-y-1/2 short:w-[min(44vw,125vh)]',
    title: 'left-[4vw] bottom-[40%] text-[18.5vw] wide:bottom-[4vh] wide:left-auto wide:right-[3vw] wide:text-[min(18.5vw,40vh)] max-sm:bottom-[45%] short:top-[12%] short:bottom-auto short:left-[4.6vw] short:right-auto short:text-[min(9vw,21vh)]',
    text: 'left-[5vw] right-[5vw] bottom-[6%] wide:top-[17%] wide:bottom-auto wide:left-auto wide:right-[3.4vw] wide:w-[26vw] max-sm:top-[56.5%] max-sm:bottom-auto short:top-[36%] short:bottom-auto short:left-[5vw] short:right-auto short:w-[42vw]',
  },
}

function Scene({ project, index }: { project: Project; index: number }) {
  const { figure, title, text } = compositions[project.slug]
  const image = project.screenshots![0]
  const phone = project.slug === 'g-fitness'
  const go = useGo()
  const path = `/projects/${project.slug}`

  return (
    <article data-scene={index} className="screen-field absolute inset-0 overflow-hidden" style={{ ...paint(project.color), color: project.ink }} aria-labelledby={`scene-${project.slug}`}>
      <h3 id={`scene-${project.slug}`} data-scene-title className={`display absolute whitespace-nowrap ${title}`}>{project.name}</h3>
      <div data-scene-figure className={`absolute perspective-distant ${figure}`}>
        <button type="button" tabIndex={-1} aria-hidden="true" data-tilt data-cursor onClick={event => go(path, { color: project.color, x: event.clientX, y: event.clientY })} className="block w-full cursor-pointer will-change-transform">
          <img
            src={image.src}
            alt=""
            width={phone ? 416 : 1024}
            height={phone ? 910 : project.slug === 'dentease' ? 512 : 554}
            loading="lazy"
            className={phone ? 'w-full rounded-[1.6rem] border-[7px] border-bark bg-white wide:rounded-[2.4rem] wide:border-[11px]' : 'w-full rounded-[2.6rem_0.4rem] wide:rounded-[5.5rem_0.7rem]'}
          />
        </button>
      </div>
      <div data-scene-text className={`absolute ${text}`}>
        <p className="font-semibold">{project.category}</p>
        <p className="mt-2 line-clamp-5 text-base leading-snug wide:line-clamp-none wide:text-lg short:line-clamp-4 short:text-base">{project.highlight}</p>
        <LeafLink to={path} color={project.color} label={`Read about ${project.name}`} className="leaf-button mt-5 short:mt-3" style={{ '--button': project.ink, '--button-text': project.color, '--button-hover': 'var(--color-sky)', '--button-hover-text': 'var(--color-bark)' } as React.CSSProperties}>
          Read more <Arrow direction="right" />
        </LeafLink>
      </div>
    </article>
  )
}

/** Three full-screen scenes. Each next project arrives inside a falling leaf. */
export default function Work() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLDivElement>(null)

  useProgress(track, progress => {
    const scenes = track.current?.querySelectorAll<HTMLElement>('[data-scene]')
    if (!scenes?.length) return
    const width = document.documentElement.clientWidth
    const height = window.innerHeight
    const position = progress * (featured.length - 1)
    let current = 0

    scenes.forEach((scene, index) => {
      const entering = index ? between(position, index - 0.82, index - 0.12) : 1
      const leaving = between(position, index + 0.1, index + 0.9)
      // Covered and unopened scenes are hidden, so Tab never lands on something you can't see.
      const covered = position > index + 0.9 && index < featured.length - 1
      scene.style.visibility = entering === 0 || covered ? 'hidden' : 'visible'
      scene.style.clipPath = entering === 1 ? 'none' : leafClip(fallingPose(entering, width, height, index % 2 ? 1 : -1))
      if (entering > 0.8) current = index
      const figure = scene.querySelector<HTMLElement>('[data-tilt]')!
      const title = scene.querySelector<HTMLElement>('[data-scene-title]')!
      const settle = index ? 1 - between(position, index - 0.55, index + 0.05) : 0
      figure.style.translate = `0 ${(settle ** 2 * 46 - leaving * 14).toFixed(2)}vh`
      figure.style.rotate = `${(settle * 16 - leaving * 7).toFixed(2)}deg`
      title.style.translate = `${(settle ** 2 * (index % 2 ? -30 : 30) + leaving * 9).toFixed(2)}vw 0`
    })
    if (section.current) {
      section.current.dataset.bg = featured[current].color
      section.current.dataset.fg = featured[current].ink
    }
  })

  // The screenshot tips like a leaf on water, and a label follows the pointer over it.
  useEffect(() => {
    if (!finePointer || reducedMotion) return
    const root = track.current!
    const tag = label.current!
    const x = gsap.quickTo(tag, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(tag, 'y', { duration: 0.5, ease: 'power3' })
    const spin = gsap.quickTo(tag, 'rotation', { duration: 0.8, ease: 'power3' })
    let over: HTMLElement | null = null
    const release = () => {
      if (over) gsap.to(over, { rotationX: 0, rotationY: 0, duration: 1.1, ease: 'elastic.out(1, 0.5)' })
      over = null
      gsap.to(tag, { scale: 0, duration: 0.3, ease: 'power3.in' })
    }
    const move = (event: PointerEvent) => {
      const target = (event.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
      x(event.clientX)
      y(event.clientY)
      spin(Math.max(-35, Math.min(35, event.movementX * 2.5)))
      if (target !== over) {
        release()
        over = target
        if (over) gsap.to(tag, { scale: 1, duration: 0.6, ease: 'back.out(1.8)' })
      }
      if (!over) return
      const box = over.getBoundingClientRect()
      gsap.to(over, {
        rotationY: ((event.clientX - box.left) / box.width - 0.5) * 20,
        rotationX: (0.5 - (event.clientY - box.top) / box.height) * 16,
        duration: 0.7,
        ease: 'power3',
      })
    }
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', release)
    return () => {
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', release)
      gsap.killTweensOf(tag)
    }
  }, [])

  return (
    <section ref={section} id="work" tabIndex={-1} aria-labelledby="work-title" data-leaves="none" data-bg={featured[0].color} data-fg={featured[0].ink} className="-mt-px outline-none">
      <h2 id="work-title" className="sr-only">Featured projects</h2>
      {reducedMotion ? (
        <div>{featured.map((project, index) => <div key={project.slug} data-bg={project.color} data-fg={project.ink} className="relative h-svh min-h-[640px]"><Scene project={project} index={index} /></div>)}</div>
      ) : (
        <div ref={track} className="relative" style={{ height: `${(1 + (featured.length - 1) * STEP) * 100}vh`, background: backing(featured[0].color, featured[featured.length - 1].color) }}>
          <div className="sticky top-0 h-svh overflow-hidden" style={{ backgroundColor: featured[0].color }}>
            {featured.map((project, index) => <Scene key={project.slug} project={project} index={index} />)}
          </div>
        </div>
      )}
      <div ref={label} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40 -mt-9 -ml-16 flex h-18 w-32 scale-0 items-center justify-center rounded-[3.2rem_0.6rem] bg-bark font-semibold text-sky">Open</div>

      <div data-bg="var(--color-mist)" data-fg="var(--color-canopy)" style={paint('var(--color-mist)')} className="field text-canopy">
        <div className="gutter grid gap-x-10 gap-y-8 pt-[10vh] pb-[14vh] lg:grid-cols-12">
          <p className="max-w-[26ch] text-lg leading-snug lg:col-span-4">I helped build the three apps above with a team. This site is my own.</p>
          <ul className="lg:col-span-8">
            {projects.map(project => (
              <li key={project.slug}>
                <LeafLink to={`/projects/${project.slug}`} color={project.color} className="group flex flex-col gap-x-6 py-2.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <span className="display text-[clamp(2rem,4.2vw,4.6rem)] transition-transform duration-700 ease-leaf group-hover:translate-x-[0.35em]">{project.name}</span>
                  <span className="font-medium">{project.category}</span>
                </LeafLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

