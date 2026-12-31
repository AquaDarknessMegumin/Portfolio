import { useLayoutEffect, useRef } from 'react'
import { CENTRE, coverLength, leafClip } from '../lib/leaf'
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

/** Length of the leaf while its veins draw. */
const LENGTH = 150

/** First visit only: a leaf draws its veins, then opens into the sky of the hero. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const cover = useRef<HTMLDivElement>(null)
  const sky = useRef<HTMLDivElement>(null)
  const veins = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    pauseScroll()
    // Offsets from the middle of the cover. The window can change size while this plays, for example
    // when the browser hides its bookmarks bar, so the size is read again for every drawing.
    const pose = { y: 25, rotation: 0, grow: 0 }
    const draw = () => {
      const { clientWidth: width, clientHeight: height } = cover.current!
      const length = LENGTH + (coverLength(width, height) - LENGTH) * pose.grow
      const y = pose.y * (1 - pose.grow)
      sky.current!.style.clipPath = leafClip({ x: width / 2, y: height / 2 + y, length, rotation: pose.rotation })
      veins.current!.style.transform = `translateY(${y}px) rotate(${pose.rotation}rad) scale(${length / LENGTH})`
    }
    draw()
    const resized = new ResizeObserver(draw)
    resized.observe(cover.current!)
    const timeline = gsap.timeline({ onComplete: () => {
      try { sessionStorage.setItem(SEEN, '1') } catch { /* Private browsing: play it again next time. */ }
      resumeScroll()
      onDone()
    } })
      .fromTo(veins.current!.querySelectorAll('[data-vein]'), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut', stagger: 0.18 })
      .to(veins.current, { autoAlpha: 0, duration: 0.25 }, 0.95)
      .to(pose, { grow: 1, rotation: 0.5, duration: 0.95, ease: 'power3.in', onUpdate: draw }, 0.95)
      .to(cover.current, { opacity: 0, duration: 0.3 })
    return () => {
      timeline.kill()
      resized.disconnect()
    }
  }, [onDone])

  return (
    <div ref={cover} aria-hidden="true" className="grain fixed inset-0 z-90 bg-canopy">
      <div ref={sky} className="grain absolute inset-0 bg-sky" />
      {/* Only the veins and stem: the leaf itself is the sky above, so there is one outline on screen. */}
      <div ref={veins} className="absolute top-1/2 left-1/2 size-0">
        <LeafIcon
          bare
          className="absolute max-w-none text-sky"
          style={{ width: LENGTH * 0.58, height: LENGTH * 1.1, left: LENGTH * -0.29, top: LENGTH * -(CENTRE + 0.1) }}
          veinColor="var(--color-canopy)"
        />
      </div>
    </div>
  )
}
