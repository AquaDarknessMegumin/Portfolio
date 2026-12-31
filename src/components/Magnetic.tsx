import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { finePointer, gsap, reducedMotion } from '../lib/motion'

/** Leans its child towards the pointer. Mouse only. */
export default function Magnetic({ children, className = 'inline-block', pull = 0.28 }: { children: ReactNode; className?: string; pull?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element || !finePointer || reducedMotion) return
    const x = gsap.quickTo(element, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.5)' })
    const y = gsap.quickTo(element, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.5)' })
    const move = (event: PointerEvent) => {
      const box = element.getBoundingClientRect()
      x((event.clientX - box.left - box.width / 2) * pull)
      y((event.clientY - box.top - box.height / 2) * pull)
    }
    const leave = () => {
      x(0)
      y(0)
    }
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerleave', leave)
    return () => {
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerleave', leave)
      gsap.killTweensOf(element)
    }
  }, [pull])

  return <span ref={ref} className={className}>{children}</span>
}
