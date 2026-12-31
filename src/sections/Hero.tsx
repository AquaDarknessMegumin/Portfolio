import { useRef } from 'react'
import { Arrow } from '../components/Icons'
import { LeafLink } from '../components/Transition'
import { gsap, SplitText, useMotion } from '../lib/motion'
import { profile } from '../resume'
import HeroScene from './HeroScene'

/** The canopy. The leaves on the branch are WebGL; they let go as the page scrolls. */
export default function Hero({ delay }: { delay: number }) {
  const section = useRef<HTMLElement>(null)

  useMotion(section, () => {
    const lines = SplitText.create('[data-name]', { type: 'lines', mask: 'lines', linesClass: 'split' })
    gsap.from('[data-glow]', { opacity: 0, duration: 2.4, ease: 'power2.out', delay })
    gsap.from(lines.lines, { yPercent: 115, duration: 1.4, ease: 'power4.out', stagger: 0.12, delay: delay + 0.15 })
    gsap.from('[data-rise]', { y: 20, autoAlpha: 0, duration: 1, ease: 'power3.out', stagger: 0.1, delay: delay + 0.8 })
    gsap.from('[data-shade]', { opacity: 0, duration: 1.6, ease: 'power2.out', delay: delay + 0.6 })
    // Leaving: the name lags slightly behind the page.
    const leaving = { trigger: section.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('#hero-title', { yPercent: 16, ease: 'none', scrollTrigger: leaving })
    gsap.to('[data-foot]', { opacity: 0, ease: 'none', scrollTrigger: { ...leaving, end: '35% top' } })
  })

  return (
    <section
      ref={section}
      id="top"
      tabIndex={-1}
      data-leaves="canopy"
      data-bg="var(--color-sky)"
      data-fg="var(--color-canopy)"
      aria-labelledby="hero-title"
      className="field h-svh min-h-[540px] short:min-h-[330px] overflow-hidden text-canopy outline-none [--field:var(--color-tide)]"
    >
      <HeroScene />
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="var(--color-bark)" strokeLinecap="round" className="absolute! inset-0 z-0! size-full">
        <g data-shade stroke="rgb(150 52 40)" strokeOpacity="0.13">
          <path className="hidden wide:block" d="M104 27C88 25 63 31 51 39" strokeWidth="9" vectorEffect="non-scaling-stroke" />
          <path className="wide:hidden" d="M104 26C84 27 60 32 48 37" strokeWidth="6" vectorEffect="non-scaling-stroke" />
        </g>
        <path className="hidden md:block" d="M104 0C98 2 95 4 92 8M97 3C88 3 77 8 68 15" strokeWidth="7" vectorEffect="non-scaling-stroke" />
        <path className="md:hidden" d="M104 -2L93 5C84 5 70 8 60 13" strokeWidth="5" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="gutter flex h-full flex-col justify-end pb-[max(1.75rem,4.5vh)] short:pb-4">
        <p data-rise className="mb-[2.6vh] text-[clamp(1.1rem,1.4vw,1.4rem)] font-medium short:mb-1">Software Engineer</p>
        <h1 id="hero-title" className="display -ml-[0.03em] text-[clamp(3.4rem,14.4vw,9rem)] wide:text-[clamp(3.5rem,min(10.6vw,22vh),13rem)] short:text-[min(9.5vw,18vh)] leading-[0.94] tracking-[-0.02em]">
          <span data-name className="block whitespace-nowrap">Shawn Ryan</span>
          <span data-name className="block whitespace-nowrap">Nacario</span>
        </h1>
        <div data-foot className="mt-[max(1.75rem,5vh)] short:mt-4 flex flex-wrap short:flex-nowrap items-end justify-between gap-x-10 gap-y-6">
          <p data-rise className="max-w-[44ch] text-[clamp(1.08rem,1.35vw,1.35rem)] leading-normal font-medium short:max-w-[34ch] short:text-base short:leading-snug">
            I build web and mobile applications, and I’m working towards AI engineering. Based in Cebu, Philippines.
          </p>
          <div data-rise className="flex flex-wrap items-center gap-3 short:shrink-0">
            <LeafLink to="/#work" className="leaf-button">See my work <Arrow direction="down" /></LeafLink>
            <a href={profile.resumeUrl} download className="leaf-button outline-only [--button-text:var(--color-canopy)]">Download résumé</a>
          </div>
        </div>
      </div>
    </section>
  )
}
