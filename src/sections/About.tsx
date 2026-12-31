import { useRef } from 'react'
import SplitHeading from '../components/SplitHeading'
import { leafMask } from '../lib/leaf'
import { paint } from '../lib/palette'
import { gsap, SplitText, useMotion } from '../lib/motion'
import { focusAreas, languages, profile } from '../resume'

export default function About() {
  const section = useRef<HTMLElement>(null)

  useMotion(section, () => {
    const words = SplitText.create('[data-statement]', { type: 'words', aria: 'none' })
    gsap.fromTo(words.words, { opacity: 0.18 }, {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: '[data-statement]', start: 'top 78%', end: 'bottom 48%', scrub: true },
    })

    // The portrait starts edge-on and turns to face you.
    const portrait = section.current!.querySelector<HTMLElement>('[data-portrait]')!
    const turn = { open: 0.08 }
    gsap.fromTo(turn, { open: 0.08 }, {
      open: 1,
      ease: 'power2.out',
      onUpdate: () => { portrait.style.clipPath = leafMask(turn.open) },
      scrollTrigger: { trigger: portrait, start: 'top 95%', end: 'top 25%', scrub: 0.5 },
    })
    gsap.fromTo(portrait, { rotation: 26, yPercent: 10 }, {
      rotation: -7,
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: portrait, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
    })

    gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((row, index) => {
      gsap.from(row, {
        x: index % 2 ? -110 : 110,
        rotation: index % 2 ? -3 : 3,
        ease: 'none',
        scrollTrigger: { trigger: row, start: 'top bottom', end: 'top 55%', scrub: 0.6 },
      })
    })
  })

  return (
    <section ref={section} id="about" tabIndex={-1} data-leaves="shade" data-bg="var(--color-canopy)" data-fg="var(--color-sky)" aria-label="About" style={paint('var(--color-canopy)')} className="field overflow-x-clip text-sky outline-none">
      <div className="gutter grid gap-y-14 pt-[14vh] lg:grid-cols-12 lg:pt-[18vh]">
        <h2 data-statement className="display leading-[0.95] text-[clamp(2.6rem,6.3vw,7.4rem)] lg:col-span-8">
          I pair strong software engineering fundamentals with modern AI tools to solve practical problems.
        </h2>
        <div className="justify-self-center lg:col-span-4 lg:mt-[16vh] lg:justify-self-end">
          <div data-portrait className="aspect-[0.7] w-[min(72vw,27vw+9rem)] bg-sun" style={{ clipPath: leafMask() }}>
            <img
              src={`${import.meta.env.BASE_URL}shawn-portrait.webp`}
              alt={`Portrait of ${profile.name}`}
              width={494}
              height={558}
              loading="lazy"
              className="size-full object-cover object-[50%_0%] mix-blend-multiply brightness-125 contrast-110 grayscale"
            />
          </div>
        </div>
      </div>

      <div className="gutter grid gap-x-10 gap-y-12 pt-[12vh] lg:grid-cols-12">
        <div className="space-y-6 text-[clamp(1.15rem,1.55vw,1.5rem)] leading-relaxed lg:col-span-6 lg:col-start-6">
          <p>From designing reliable backend APIs and structured data models to crafting intuitive user interfaces, I focus on writing clean, maintainable code.</p>
          <p>I’m always curious and continuously exploring emerging AI technologies, and I aim to build smarter, user-focused applications that make a real impact.</p>
          <p className="text-sun">Based in {profile.location}. I speak {languages.slice(0, -1).join(', ')} and {languages.at(-1)}, and I’m open to opportunities.</p>
        </div>
      </div>

      <div className="gutter py-[18vh]">
        <h2 className="sr-only">What I focus on</h2>
        <ul className="space-y-[7vh]">
          {focusAreas.map(({ title, text }, index) => (
            <li key={title} data-drift className={['', 'lg:ml-[22vw]', 'lg:ml-[9vw]'][index]}>
              <SplitHeading as="h3" className="text-[clamp(2.4rem,6.6vw,7.6rem)]">{title}</SplitHeading>
              <p className="mt-4 max-w-[38ch] text-lg text-sky/85">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
