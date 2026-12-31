import { useEffect, useLayoutEffect, useRef } from 'react'
import type { RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText }

export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

let lenis: Lenis | null = null

/** Starts smooth scrolling and drives it from GSAP's ticker, so there is one frame loop. */
export function startSmoothScroll() {
  if (reducedMotion) return () => {}
  const instance = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 })
  lenis = instance
  const tick = (time: number) => instance.raf(time * 1000)
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    instance.destroy()
    if (lenis === instance) lenis = null
  }
}

export const pauseScroll = () => lenis?.stop()
/** Restarting cancels any scroll in progress, so only do it when scrolling is really paused. */
export const resumeScroll = () => { if (lenis?.isStopped) lenis.start() }

export function scrollToY(top: number, immediate = false) {
  // Lenis measures the page lazily; after a route change its old limit would cut the jump short.
  lenis?.resize()
  if (lenis) lenis.scrollTo(top, { immediate, force: true, duration: immediate ? undefined : 1.6 })
  else window.scrollTo({ top, behavior: 'instant' })
}

/** Scrolls to a section and moves keyboard focus there. */
export function scrollToSection(id: string, immediate = false) {
  const target = document.getElementById(id)
  if (!target) return
  scrollToY(id === 'top' ? 0 : target.getBoundingClientRect().top + window.scrollY, immediate)
  target.focus({ preventScroll: true })
}

/** Calls back with 0 to 1 as the element scrolls through the given range. */
export function useProgress(
  ref: RefObject<HTMLElement | null>,
  onProgress: (progress: number) => void,
  { start = 'top top', end = 'bottom bottom' }: { start?: string; end?: string } = {},
) {
  const callback = useRef(onProgress)
  callback.current = onProgress
  useEffect(() => {
    if (!ref.current || reducedMotion) return
    const run = (self: ScrollTrigger) => callback.current(self.progress)
    const trigger = ScrollTrigger.create({ trigger: ref.current, start, end, onUpdate: run, onRefresh: run })
    run(trigger)
    return () => trigger.kill()
  }, [ref, start, end])
}

/** Runs GSAP code scoped to an element and reverts all of it on unmount. Skipped for reduced motion. */
export function useMotion(ref: RefObject<HTMLElement | null>, build: () => void) {
  const setup = useRef(build)
  useLayoutEffect(() => {
    if (!ref.current || reducedMotion) return
    let context: gsap.Context | undefined
    let live = true
    // Text has to be split after the fonts arrive, or the line breaks are wrong.
    document.fonts.ready.then(() => {
      if (live && ref.current) context = gsap.context(setup.current, ref.current)
    })
    return () => {
      live = false
      context?.revert()
    }
  }, [ref])
}
