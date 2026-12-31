import { useEffect, useRef } from 'react'
import { coverLength, leafClip } from '../lib/leaf'
import { gsap, pauseScroll, resumeScroll } from '../lib/motion'
import { LeafIcon } from './Icons'

const SEEN = 'shawn-intro-seen'

export const shouldIntroduce = () => {
  try {
    return (window.location.pathname === '/' || Boolean(import.meta.env.VITE_EMBEDDED)) && !window.location.hash && !sessionStorage.getItem(SEEN)
  } catch {
    return false
  }
}

/** Seconds until the opening leaf has cleared the hero. */
export const INTRO_SECONDS = 1.5

/** First visit only: a leaf draws its veins, then opens into the sky of the hero. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const cover = useRef<HTMLDivElement>(null)
  const sky = useRef<HTMLDivElement>(null)
  const icon = useRef<HTMLDivElement>(null)

  useEffect(() => {
    pauseScroll()
    const { innerWidth: width, innerHeight: height } = window
    const pose = { x: width / 2, y: height / 2 + 17, length: 150, rotation: 0 }
    const veins = icon.current!.querySelectorAll('[data-vein]')
    const timeline = gsap.timeline({ onComplete: () => {
      try { sessionStorage.setItem(SEEN, '1') } catch { /* Private browsing: play it again next time. */ }
      resumeScroll()
      onDone()
    } })
      .set(sky.current, { clipPath: leafClip(pose) })
      .fromTo(veins, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut', stagger: 0.18 })
      .to(icon.current, { opacity: 0, duration: 0.25 }, 0.95)
      .to(pose, {
        y: height / 2,
        length: coverLength(width, height),
        rotation: 0.5,
        duration: 0.95,
        ease: 'power3.in',
        onUpdate: () => { sky.current!.style.clipPath = leafClip(pose) },
      }, 0.95)
      .to(cover.current, { opacity: 0, duration: 0.3 })
    return () => { timeline.kill() }
  }, [onDone])

  return (
    <div ref={cover} aria-hidden="true" className="grain fixed inset-0 z-90 bg-canopy">
      <div ref={sky} className="grain absolute inset-0 bg-sky" />
      <div ref={icon} className="absolute inset-0 grid place-items-center">
        <LeafIcon className="h-[165px] text-sky" veinColor="var(--color-canopy)" />
      </div>
    </div>
  )
}
