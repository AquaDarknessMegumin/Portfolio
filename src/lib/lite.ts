/**
 * The lighter version of the site, for browsers that draw without a graphics card (graphics acceleration turned off, or an old machine).
 * It keeps every section, colour and leaf wipe, but drops the film grain, simplifies the gradients and keeps the leaves still.
 * It only ever switches on, never back off, so the page can't flicker between the two.
 */
const KEY = 'shawn-lite'

/** Share of scrolling time spent on late frames that counts as struggling. Measured: about 50 to 75% without a graphics card, under 25% with one. */
const STRUGGLING = 0.4
/** Milliseconds of scrolling judged at a time. Long enough that one heavy moment doesn't count. */
const STRETCH = 1800
/** Loading, and warmUp() in lib/warmup.ts, are allowed to be slow. */
const SETTLE = 3500

let lite = false
const listeners = new Set<() => void>()

export const isLite = () => lite

/** Runs once, when the lighter version switches on. */
export function onLite(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function goLite() {
  if (lite) return
  lite = true
  document.documentElement.classList.add('lite')
  try { sessionStorage.setItem(KEY, '1') } catch { /* Private browsing: it is measured again on the next page load. */ }
  listeners.forEach(listener => listener())
}

/** Browsers can hide that they draw in software, so this times the frames while the visitor scrolls. */
export function watchFrames() {
  try {
    if (sessionStorage.getItem(KEY)) return goLite()
  } catch { /* Private browsing. */ }

  let last = 0
  let scroll = window.scrollY
  let recent: number[] = []
  /** Time between frames when nothing is late. Some screens and battery savers run at 30 a second, which is not a struggle. */
  let usual = Infinity
  /** The last STRETCH of scrolling, frame by frame. */
  const frames: { elapsed: number; late: number }[] = []
  let scrolled = 0
  let late = 0

  const tick = (now: number) => {
    if (lite) return
    requestAnimationFrame(tick)
    const elapsed = now - last
    last = now
    const moved = window.scrollY !== scroll
    scroll = window.scrollY
    // Longer gaps mean the tab was in the background.
    if (elapsed > 250 || now < SETTLE) return

    recent.push(elapsed)
    if (recent.length === 30) {
      usual = Math.min(usual, recent.sort((a, b) => a - b)[7])
      recent = []
    }
    if (!moved || usual === Infinity) return
    const frame = { elapsed, late: elapsed > Math.max(20, Math.min(usual, 36) * 1.5) ? elapsed : 0 }
    frames.push(frame)
    scrolled += frame.elapsed
    late += frame.late
    if (scrolled < STRETCH) return
    if (late / scrolled > STRUGGLING) return goLite()
    while (scrolled >= STRETCH) {
      const oldest = frames.shift()!
      scrolled -= oldest.elapsed
      late -= oldest.late
    }
  }
  requestAnimationFrame(tick)
}
