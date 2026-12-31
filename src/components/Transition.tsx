import { createContext, useCallback, useContext, useRef } from 'react'
import type { MouseEvent, ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { coverLength, leafClip } from '../lib/leaf'
import { gsap, pauseScroll, reducedMotion, resumeScroll, scrollToSection } from '../lib/motion'

type Go = (to: string, options?: { color?: string; x?: number; y?: number }) => void

const TransitionContext = createContext<Go>(() => {})
export const useGo = () => useContext(TransitionContext)

/** Page changes: a leaf the colour of the next page grows from where you clicked. */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null)
  const busy = useRef(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const go = useCallback<Go>((to, { color = 'var(--color-sky)', x = window.innerWidth / 2, y = window.innerHeight / 2 } = {}) => {
    const [path, hash] = to.split('#')
    if ((path || '/') === pathname) {
      scrollToSection(hash || 'top')
      return
    }
    if (busy.current) return
    if (reducedMotion) {
      navigate(to)
      return
    }
    busy.current = true
    pauseScroll()
    const element = overlay.current!
    const { innerWidth: width, innerHeight: height } = window
    const pose = { x, y, length: 0, rotation: -2.2 }
    element.style.backgroundColor = color
    element.style.visibility = 'visible'
    gsap.set(element, { opacity: 1 })
    gsap.timeline()
      .to(pose, {
        x: width / 2,
        y: height / 2,
        length: coverLength(width, height),
        rotation: 0,
        duration: 0.95,
        ease: 'power3.in',
        onUpdate: () => { element.style.clipPath = leafClip(pose) },
      })
      .add(() => {
        element.style.clipPath = 'none'
        navigate(to)
      })
      .to(element, {
        opacity: 0,
        duration: 0.4,
        delay: 0.15,
        onComplete: () => {
          element.style.visibility = 'hidden'
          busy.current = false
          resumeScroll()
        },
      })
  }, [navigate, pathname])

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <div ref={overlay} aria-hidden="true" className="grain invisible fixed inset-0 z-80" />
    </TransitionContext.Provider>
  )
}

type LeafLinkProps = {
  to: string
  color?: string
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  label?: string
  onGo?: () => void
}

/** A real link that uses the leaf transition for plain clicks. */
export function LeafLink({ to, color, children, className, style, label, onGo }: LeafLinkProps) {
  const go = useGo()
  const click = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return
    event.preventDefault()
    onGo?.()
    // Keyboard clicks report 0,0; start those from the middle of the screen.
    go(to, event.detail ? { color, x: event.clientX, y: event.clientY } : { color })
  }
  return <a href={to} onClick={click} className={className} style={style} aria-label={label}>{children}</a>
}
