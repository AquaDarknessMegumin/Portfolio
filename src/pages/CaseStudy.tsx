import { useRef } from 'react'
import { Arrow } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import SplitHeading from '../components/SplitHeading'
import { LeafLink } from '../components/Transition'
import { leafMask } from '../lib/leaf'
import { gsap, SplitText, useMotion } from '../lib/motion'
import { paint } from '../lib/palette'
import { projects } from '../resume'
import type { Project } from '../resume'

export default function CaseStudy({ project }: { project: Project }) {
  const page = useRef<HTMLElement>(null)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const image = project.screenshots![0]
  const phone = project.slug === 'lightwork'

  useMotion(page, () => {
    const figure = page.current!.querySelector<HTMLElement>('[data-figure]')!
    if (phone) {
      gsap.from(figure, { y: 160, rotation: -24, duration: 1.3, ease: 'power3.out' })
    } else {
      const shape = { open: 0 }
      const leaf = leafMask().slice(8, -1).split(',').map(point => point.split(' ').map(parseFloat))
      // The screenshot arrives as a leaf and relaxes into a frame.
      gsap.to(shape, {
        open: 1,
        duration: 1.3,
        ease: 'power3.inOut',
        onUpdate: () => {
          const points = leaf.map(([x, y]) => {
            const reach = Math.max(Math.abs(x - 50), Math.abs(y - 50)) || 1
            const squareX = 50 + ((x - 50) / reach) * 50
            const squareY = 50 + ((y - 50) / reach) * 50
            return `${(x + (squareX - x) * shape.open).toFixed(2)}% ${(y + (squareY - y) * shape.open).toFixed(2)}%`
          })
          figure.style.clipPath = `polygon(${points.join(',')})`
        },
        onComplete: () => { figure.style.clipPath = 'none' },
      })
    }
    gsap.to('[data-figure] img', { yPercent: phone ? 0 : 5, ease: 'none', scrollTrigger: { trigger: figure, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.utils.toArray<HTMLElement>('[data-lines]').forEach(text => {
      const split = SplitText.create(text, { type: 'lines', mask: 'lines', linesClass: 'split', aria: 'none' })
      gsap.from(split.lines, { yPercent: 110, duration: 0.95, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: text, start: 'top 85%', once: true } })
    })
  })

  return (
    <main ref={page} data-leaves="page" data-bg={project.color} data-fg={project.ink} className="field min-h-svh" style={{ ...paint(project.color), color: project.ink }}>
      <div className="gutter pt-[108px]">
        <LeafLink to="/#work" color="var(--color-flame)" className="vein-link font-semibold">All work</LeafLink>
        <div className={phone ? 'grid items-end gap-x-10 gap-y-10 md:grid-cols-[1fr_auto]' : ''}>
          <div>
            <SplitHeading as="h1" className={`mt-[4vh] -ml-[0.03em] ${phone ? 'whitespace-nowrap text-[clamp(4rem,13vw,19rem)]' : project.name.length > 9 ? 'text-[clamp(3.2rem,14.6vw,20rem)]' : 'whitespace-nowrap text-[clamp(4rem,19.6vw,27rem)]'}`}>{project.name}</SplitHeading>
            <div className="mt-[4vh] grid gap-x-10 gap-y-6 lg:grid-cols-12">
              <p className={`text-[clamp(1.3rem,2.1vw,2.1rem)] leading-snug font-medium ${phone ? 'lg:col-span-11' : 'lg:col-span-7'}`} data-lines>{project.highlight}</p>
              <div className={`flex flex-wrap items-start gap-3 ${phone ? 'lg:col-span-11' : 'lg:col-span-4 lg:col-start-9'}`} style={{ '--button': project.ink, '--button-text': project.color, '--button-hover': 'var(--color-bark)', '--button-hover-text': 'var(--color-sky)' } as React.CSSProperties}>
                {project.demoUrl && <Magnetic><a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="leaf-button">Open live site <Arrow /></a></Magnetic>}
                {project.repositoryUrl && <Magnetic><a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="leaf-button">Source code <Arrow /></a></Magnetic>}
              </div>
            </div>
          </div>
          <div data-figure className={phone ? 'mx-auto w-[min(62vw,19rem)] rotate-4 overflow-hidden rounded-[2.4rem] border-[10px] border-bark md:mr-[4vw] md:w-[min(24vw,20rem)]' : 'mt-[7vh] overflow-hidden rounded-[3rem_0.5rem] md:rounded-[8rem_1rem]'}>
            <img src={image.src} alt={image.alt} className={phone ? 'w-full' : 'w-full scale-105'} />
          </div>
        </div>
      </div>

      <div className="gutter grid gap-x-10 gap-y-14 pt-[16vh] pb-[18vh] lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 className="text-xl font-semibold">Built with</h2>
          <ul className="mt-3 text-lg">{project.stack.split(', ').map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="lg:col-span-9">
          <h2 className="text-xl font-semibold">What I did</h2>
          <ul className="mt-3 space-y-[6vh]">
            {project.contributions.map((item, index) => (
              <li key={item} className={`max-w-[34ch] text-[clamp(1.6rem,3.1vw,3.2rem)] leading-[1.18] font-medium tracking-tight ${index % 2 ? 'lg:ml-[8vw]' : ''}`}><span data-lines className="block">{item}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <LeafLink
        to={`/projects/${next.slug}`}
        color={next.color}
        className="gradient-field gutter group block overflow-hidden pt-[9vh] pb-[7vh]"
        style={{ ...paint(next.color), color: next.ink }}
      >
        <span className="text-xl font-semibold">Next project</span>
        <span className={`display mt-3 block whitespace-nowrap transition-transform duration-1000 ease-leaf group-hover:translate-x-[3vw] ${next.name.length > 9 ? 'text-[13.5vw]' : 'text-[21vw]'}`}>{next.name}</span>
      </LeafLink>
    </main>
  )
}
