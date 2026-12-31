import { createLeafRenderer, FLOATS } from './renderer'
import type { LeafRenderer } from './renderer'
import { goLite, isLite, onLite } from '../lib/lite'

/** How the leaves behave while a section fills the screen. Set with data-leaves on the section. */
type Zone = { falling: number; turn: [number, number]; edges: boolean; pile?: boolean }

const zones: Record<string, Zone> = {
  canopy: { falling: 3, turn: [0.45, 0.8], edges: false },
  open: { falling: 13, turn: [0.4, 0.95], edges: false },
  shade: { falling: 7, turn: [0.45, 0.78], edges: true },
  page: { falling: 4, turn: [0.05, 0.9], edges: true },
  bark: { falling: 7, turn: [0.42, 0.68], edges: true },
  ground: { falling: 4, turn: [0.5, 1], edges: false, pile: true },
  /** The project scenes and the stack have their own leaf, so these fade out. */
  none: { falling: 0, turn: [0.5, 0.8], edges: true },
}

type Mode = 'canopy' | 'return' | 'fall' | 'pile' | 'parked'

type Leaf = {
  mode: Mode
  x: number
  y: number
  length: number
  scale: number
  depth: number
  rx: number
  ry: number
  rz: number
  spin: number
  vx: number
  vy: number
  phase: number
  pace: number
  turn: number
  curl: number
  seed: number
  /** Where it grows on the branch, and how far the page scrolls before it lets go. */
  home?: { x: number; y: number; rx: number; ry: number; rz: number; release: number; turn: number; grow: number }
  /** Where it lies in the pile: offset from the page bottom, and its resting angles. */
  rest?: { x: number; y: number; rx: number; rz: number }
}

/** The lowest canvas resolution, still soft rather than blocky for leaves this size. */
const SLOWEST = 0.7

/** Shadow strength, size next to its leaf, and offset as a share of the screen. Hero.tsx draws the branch's shadow at the same offset. */
const SHADOW = { strength: 0.17, scale: 1, wide: -0.17, narrow: -0.12, down: 0.24 }

const random = (from: number, to: number) => from + Math.random() * (to - from)
const damp = (value: number, target: number, rate: number, dt: number) => value + (target - value) * (1 - Math.exp(-rate * dt))

export class LeafField {
  private leaves: Leaf[] = []
  private canvas = document.createElement('canvas')
  private renderer: LeafRenderer | null
  /** Canvas pixels per CSS pixel. Starts sharp and drops on machines that can't keep up. */
  private quality = navigator.hardwareConcurrency > 4 ? 1.5 : 1.2
  private pace = 16
  private paceFrames = -60
  private skip = false
  private stale = 0
  private data = new Float32Array(FLOATS * 200)
  private shadows = new Float32Array(FLOATS * 200)
  private hero = false
  private width = 0
  private height = 0
  private scroll = window.scrollY
  private wind = 0
  private pointer = { x: -9999, y: -9999, vx: 0, vy: 0 }
  private zone = zones.none
  private frame = 0
  private last = 0
  private drawn = 0
  private time = 0
  private born = performance.now()
  private spawnWait = 0
  private shown = 1
  private dimmed = false
  private jumped = false
  private pageBottom = 0
  /** Where the canvas sits on the page in the lighter version. */
  private spot: 'top' | 'bottom' | 'away' | null = null
  private cleanup: (() => void)[] = []

  constructor(private host: HTMLElement, private still: boolean, private startDelay = 0) {
    this.canvas.className = 'leaf-canvas'
    host.append(this.canvas)
    this.renderer = createLeafRenderer(this.canvas)
    if (!this.renderer) return
    if (this.renderer.software) goLite()

    const on = <K extends keyof WindowEventMap>(type: K, handler: (event: WindowEventMap[K]) => void) => {
      window.addEventListener(type, handler, { passive: true })
      this.cleanup.push(() => window.removeEventListener(type, handler))
    }
    on('resize', () => {
      // Mobile browsers resize when the address bar moves; only a new width needs a new canopy.
      const { width, height } = this
      this.resize()
      if (this.width !== width) this.grow()
      else if (this.height === height) return
      if (this.spot) this.settle(true)
    })
    this.resize()
    this.grow()

    if (still || isLite()) {
      this.lighten()
      return
    }
    this.cleanup.push(onLite(() => {
      cancelAnimationFrame(this.frame)
      // Leaves in the air can't stay there, so fade them out before the still ones appear.
      this.canvas.style.transition = 'opacity 400ms'
      this.canvas.style.opacity = '0'
      const timer = setTimeout(() => {
        this.lighten()
        this.canvas.style.opacity = '1'
      }, 420)
      this.cleanup.push(() => clearTimeout(timer))
    }))
    on('pointermove', event => {
      if (event.pointerType === 'touch') return
      if (this.pointer.x > -9000) {
        this.pointer.vx = this.pointer.vx * 0.6 + (event.clientX - this.pointer.x) * 0.4
        this.pointer.vy = this.pointer.vy * 0.6 + (event.clientY - this.pointer.y) * 0.4
      }
      this.pointer.x = event.clientX
      this.pointer.y = event.clientY
    })
    this.frame = requestAnimationFrame(this.tick)
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    this.cleanup.forEach(stop => stop())
    this.renderer?.destroy()
    this.canvas.remove()
  }

  /** Rebuilds the leaves after a route change: only the home page has a canopy. */
  grow() {
    const { width: w, height: h } = this
    const leaves: Leaf[] = []
    this.scroll = window.scrollY
    const unit = Math.min(w * 0.42, h * 0.46, 430)
    this.hero = !!document.querySelector('[data-leaves="canopy"]')
    if (this.hero) {
      const small = w < 1024
      const twigs = small
        ? [{ x: 0.93, y: 0.05, n: 11, size: 0.98 }, { x: 0.6, y: 0.13, n: 6, size: 0.56 }]
        : [{ x: 0.92, y: 0.08, n: 12, size: 0.9 }, { x: 0.68, y: 0.15, n: 8, size: 0.6 }]
      for (const twig of twigs) {
        for (let i = 0; i < twig.n; i++) {
          const fan = (i + 0.5) / twig.n
          const layer = i % 3
          const rz = (fan - 0.5) * 4.7 + random(-0.12, 0.12)
          const length = unit * twig.size * (0.72 + layer * 0.14 + random(-0.05, 0.06))
          const late = Math.random()
          leaves.push(this.leaf({
            mode: 'canopy',
            length,
            scale: 0,
            depth: 0.8 + layer * 0.15,
            home: {
              x: twig.x * w,
              y: twig.y * h,
              rx: random(-0.55, 0.35),
              ry: random(-0.5, 0.5),
              rz,
              release: late < 0.34 ? Infinity : random(0.04, 0.75) * h,
              turn: Math.random() < 0.12 ? random(0.46, 0.66) : random(0, 0.16),
              grow: 0.15 + fan * 0.5 + Math.random() * 0.35,
            },
          }))
        }
      }
    }
    const pile = document.querySelector('[data-leaves="ground"]') ? (w < 768 ? 60 : 90) : 0
    for (let i = 0; i < pile; i++) {
      const x = random(-0.02, 1.02)
      // Leaves gather deeper at the sides, as they do against a kerb.
      const mound = 0.35 + 0.65 * Math.abs(x - 0.45) ** 0.8 * 1.4
      leaves.push(this.leaf({
        length: unit * random(0.5, 0.74),
        depth: 1,
        rest: { x: x * w, y: Math.random() ** 1.5 * h * 0.17 * mound - 14, rx: random(0.75, 1.15) * (Math.random() < 0.5 ? 1 : -1), rz: random(-3.1, 3.1) },
      }))
    }
    for (let i = leaves.length; i < pile + 14 || i < 14; i++) leaves.push(this.leaf({ length: unit * random(0.34, 0.62) }))
    // Larger leaves are nearer, so they are drawn last.
    this.leaves = leaves.sort((a, b) => a.length - b.length)
    for (const leaf of this.leaves) if (leaf.home) this.placeAtHome(leaf)
    this.born = performance.now()
    if (this.spot) this.settle(true)
  }

  private leaf(values: Partial<Leaf>): Leaf {
    return {
      mode: 'parked', x: 0, y: -999, length: 200, scale: 1, depth: random(0.55, 1.1),
      rx: 0, ry: 0, rz: 0, spin: random(-0.7, 0.7), vx: 0, vy: 0, phase: random(0, 6.28), pace: random(0.85, 1.25),
      turn: 0.6, curl: random(-0.9, 1.1), seed: Math.random(), ...values,
    }
  }

  private resize() {
    this.width = document.documentElement.clientWidth
    this.height = this.canvas.clientHeight
    this.renderer?.resize(this.width, this.height, this.quality)
  }

  private placeAtHome(leaf: Leaf) {
    const home = leaf.home!
    leaf.rx = home.rx
    leaf.ry = home.ry
    leaf.rz = home.rz
    leaf.turn = home.turn
    this.hang(leaf)
  }

  /** Position of a leaf's middle when its stem is held at its twig. */
  private hang(leaf: Leaf) {
    const home = leaf.home!
    const reach = leaf.length * 0.6 * Math.cos(leaf.rx)
    leaf.x = home.x - Math.sin(leaf.rz) * reach
    leaf.y = home.y - this.scroll + Math.cos(leaf.rz) * reach
  }

  private readZone() {
    let current = zones.none
    const middle = this.height * 0.55
    for (const element of document.querySelectorAll<HTMLElement>('[data-leaves]')) {
      if (element.getBoundingClientRect().top <= middle) current = zones[element.dataset.leaves!] ?? zones.none
    }
    this.zone = current
    this.pageBottom = document.documentElement.scrollHeight - this.scroll
  }

  private drop(leaf: Leaf, fromBottom = false) {
    const { edges, turn } = this.zone
    const lane = edges ? (Math.random() < 0.5 ? random(-0.03, 0.04) : random(0.96, 1.03)) : random(0.02, 0.98)
    leaf.mode = 'fall'
    leaf.x = lane * this.width
    leaf.y = fromBottom ? this.height + leaf.length : -leaf.length * random(0.7, 1.4)
    leaf.vx = leaf.vy = 0
    leaf.rx = random(-0.9, 0.9)
    leaf.turn = random(...turn)
    leaf.scale = 1
  }

  private tick = (now: number) => {
    this.frame = requestAnimationFrame(this.tick)
    const elapsed = now - this.last
    this.last = now
    this.watchPace(elapsed)
    // On the slowest machines the leaves move on every other frame and the page keeps the rest.
    this.skip = this.quality <= SLOWEST && this.pace > 26 && !this.skip
    if (this.skip) return

    const next = window.scrollY
    let moved = next - this.scroll
    const dt = Math.min(0.05, (now - this.drawn) / 1000 || 0.016)
    this.drawn = now
    this.scroll = next
    // Sections only move when the page does; look again now and then in case the layout changed.
    if (moved || this.stale-- <= 0) {
      this.readZone()
      this.stale = 20
    }
    // The first time the canvas is see-through, Firefox stops to build a graphics program. Do that now, by an amount you can't see,
    // instead of when the first section without leaves scrolls in.
    if (!this.dimmed && now - this.born > (this.startDelay + 1) * 1000) {
      this.dimmed = true
      this.shown = Math.min(this.shown, 0.97)
    }
    this.shown = damp(this.shown, this.zone === zones.none ? 0 : 1, 7, dt)
    if (this.zone === zones.none && this.shown < 0.02) {
      // Nothing to see: stop simulating and drawing until a section wants leaves again.
      if (this.canvas.style.visibility !== 'hidden') this.canvas.style.visibility = 'hidden'
      return
    }
    if (this.canvas.style.visibility) this.canvas.style.visibility = ''
    const opacity = this.shown > 0.99 ? '1' : this.shown.toFixed(2)
    if (this.canvas.style.opacity !== opacity) this.canvas.style.opacity = opacity

    this.time += dt
    // After a jump (a link, a route change) there is no wind to speak of.
    this.jumped = Math.abs(moved) > this.height
    if (this.jumped) moved = 0
    this.wind = damp(this.wind, Math.max(-60, Math.min(60, moved)), 5, dt)
    this.pointer.vx *= Math.exp(-7 * dt)
    this.pointer.vy *= Math.exp(-7 * dt)
    this.step(dt, moved, now)
    this.render()
  }

  /** Draws fewer pixels when frames run late. Checked about once a second, and never raised again, so it can't flicker. */
  private watchPace(elapsed: number) {
    if (elapsed > 250) return // The tab was in the background.
    this.pace += (elapsed - this.pace) * 0.06
    if (++this.paceFrames < 45) return
    this.paceFrames = 0
    if (this.pace > 21 && this.quality > SLOWEST) {
      this.quality = Math.max(SLOWEST, Math.min(this.quality, window.devicePixelRatio) * 0.78)
      this.renderer?.resize(this.width, this.height, this.quality)
    }
  }

  private step(dt: number, moved: number, now: number) {
    const { width: w, height: h, zone, wind, pointer } = this
    const breeze = Math.sin(this.time * 0.31) * 16 + Math.sin(this.time * 0.83 + 1.3) * 9
    const age = (now - this.born) / 1000 - this.startDelay
    const speed = Math.hypot(pointer.vx, pointer.vy)
    let falling = 0

    for (const leaf of this.leaves) {
      const { home, rest } = leaf
      const dx = leaf.x - pointer.x
      const dy = leaf.y - pointer.y
      const reach = 210
      const near = Math.max(0, 1 - Math.hypot(dx, dy) / reach)
      const gust = near * near

      if (home) {
        if ((leaf.mode === 'canopy' || leaf.mode === 'return') && this.scroll > home.release) {
          leaf.mode = 'fall'
          leaf.vy = 30
        } else if ((leaf.mode === 'fall' || leaf.mode === 'parked') && this.scroll < home.release * 0.92 && this.scroll < h) {
          // Scroll back up and the leaf goes back to its branch.
          if (leaf.mode === 'parked') {
            leaf.x = random(0, w)
            leaf.y = h + leaf.length
          }
          leaf.mode = 'return'
        }
      }

      if (leaf.mode === 'canopy') {
        const grown = Math.max(0, Math.min(1, (age - home!.grow) / 1.1))
        leaf.scale = 1 - Math.pow(1 - grown, 4)
        const sway = Math.sin(this.time * 0.9 * leaf.pace + leaf.phase) * 0.045 + Math.sin(this.time * 2.1 + leaf.phase * 2) * 0.012
        leaf.spin += (gust * (pointer.vx * 0.012) - (leaf.spin * 9 + (leaf.rz - home!.rz - sway) * 60) * dt)
        leaf.spin -= wind * 0.0016 * Math.sin(home!.rz + 0.6)
        leaf.rz += leaf.spin * dt * 3
        leaf.rx = damp(leaf.rx, home!.rx - wind * 0.012 + gust * 0.25, 6, dt)
        leaf.ry = damp(leaf.ry, home!.ry + sway * 3 + gust * pointer.vx * 0.02, 5, dt)
        this.hang(leaf)
        continue
      }

      if (leaf.mode === 'return') {
        const { x, y } = leaf
        this.hang(leaf)
        const targetX = leaf.x
        const targetY = leaf.y
        leaf.x = damp(x, targetX, 3.6, dt)
        leaf.y = damp(y - moved * 0.5, targetY, 3.6, dt)
        leaf.rx = damp(leaf.rx, home!.rx, 3.4, dt)
        leaf.ry = damp(leaf.ry, home!.ry, 3.4, dt)
        leaf.rz = damp(leaf.rz, home!.rz, 3.4, dt)
        leaf.turn = damp(leaf.turn, home!.turn, 2, dt)
        leaf.spin = 0
        if (Math.hypot(leaf.x - targetX, leaf.y - targetY) < 2) leaf.mode = 'canopy'
        continue
      }

      if (rest) {
        const floor = this.pageBottom - rest.y
        if (leaf.mode === 'parked' && zone.pile) {
          // Most are already down when you arrive. The rest come down with you.
          leaf.turn = random(0, 1) < 0.18 ? random(0.02, 0.2) : random(0.55, 1)
          leaf.x = rest.x
          leaf.rz = rest.rz
          if ((this.jumped || floor > h + leaf.length * 0.6) && Math.random() < 0.72) {
            leaf.mode = 'pile'
            leaf.y = floor
            leaf.rx = rest.rx
          } else {
            leaf.mode = 'fall'
            leaf.y = -random(0.3, 1.6) * h
            leaf.rx = random(-1, 1)
          }
        }
        if (leaf.mode === 'pile') {
          leaf.y = floor
          leaf.rx = damp(leaf.rx, rest.rx, 4, dt)
          leaf.rz = damp(leaf.rz, rest.rz, 3, dt)
          leaf.ry = damp(leaf.ry, 0, 4, dt)
          if (gust > 0.05 && speed > 5) {
            leaf.mode = 'fall'
            leaf.vx = pointer.vx * 16 * gust + random(-60, 60)
            leaf.vy = -random(180, 420) * Math.min(1, speed / 18) * (0.4 + gust)
            leaf.spin = random(-3, 3)
          }
          if (!zone.pile && floor > h * 2.2) leaf.mode = 'parked'
          continue
        }
        if (leaf.mode === 'fall' && !zone.pile && leaf.y > h + leaf.length) leaf.mode = 'parked'
      }

      if (leaf.mode === 'parked') continue

      // A falling leaf slides from side to side, slows at the end of each swing and tips over.
      if (!rest) falling++
      leaf.scale = damp(leaf.scale, 1, 4, dt)
      leaf.phase += dt * leaf.pace * 1.55
      const swing = Math.cos(leaf.phase)
      const size = leaf.length / 260
      leaf.vx = damp(leaf.vx, breeze + swing * 105 * size, 2.4, dt) + gust * pointer.vx * 7
      leaf.vy = damp(leaf.vy, (62 + 46 * Math.cos(leaf.phase * 2)) * (0.7 + leaf.depth * 0.5), 2.2, dt) + gust * pointer.vy * 5
      leaf.x += leaf.vx * dt
      leaf.y += leaf.vy * dt * (zone.edges && !rest && falling > zone.falling ? 2.4 : 1) - moved * (rest ? 1 : leaf.depth * 0.8)
      leaf.spin = damp(leaf.spin, 0.35 * Math.sin(leaf.seed * 40), 0.9, dt) + wind * 0.0035 * (leaf.seed > 0.5 ? 1 : -1) + gust * pointer.vx * 0.02
      leaf.ry += leaf.spin * dt * 2.2
      leaf.rz += (swing * 0.55 - Math.sin(leaf.rz) * 0.35) * dt * 1.5
      leaf.rx = damp(leaf.rx, Math.sin(leaf.phase) * 0.75 - wind * 0.022, 2.6, dt)
      if (home) leaf.turn = damp(leaf.turn, 0.5 + leaf.seed * 0.25, 0.8, dt)

      if (rest) {
        leaf.x = damp(leaf.x, rest.x, 0.55, dt)
        const floor = this.pageBottom - rest.y
        if (leaf.y >= floor && leaf.vy > 0) {
          leaf.mode = 'pile'
          rest.x = leaf.x
          leaf.rz %= Math.PI * 2
          leaf.ry %= Math.PI
        }
        continue
      }

      const margin = leaf.length * 0.9
      const surplus = falling > zone.falling
      // Beside long text, leaves drift clear of the middle of the page.
      if (zone.edges && leaf.x > w * 0.06 && leaf.x < w * 0.94) leaf.vx += (leaf.x < w / 2 ? -1 : 1) * 520 * dt
      if (leaf.y > h + margin || leaf.x < -margin * 1.6 || leaf.x > w + margin * 1.6) {
        if (surplus) leaf.mode = 'parked'
        else this.drop(leaf)
      } else if (leaf.y < -margin * 1.8 && moved > 0) {
        if (surplus) leaf.mode = 'parked'
        else this.drop(leaf, true)
      }
    }

    this.spawnWait -= dt + Math.abs(moved) / 900
    if (falling < zone.falling && this.spawnWait <= 0) {
      const spare = this.leaves.filter(leaf => leaf.mode === 'parked' && !leaf.rest && !(leaf.home && this.scroll < h))
      const leaf = spare[Math.floor(Math.random() * spare.length)]
      if (leaf) this.drop(leaf, wind > 6 && Math.random() < 0.7)
      this.spawnWait = random(0.25, 0.9)
    }
  }

  /** Reduced motion and the lighter version: still leaves on a canvas that scrolls with the page, so scrolling never redraws them. */
  private lighten() {
    this.canvas.style.position = 'absolute'
    this.quality = Math.min(window.devicePixelRatio, 1.5)
    this.resize()
    this.settle(true)
    const move = () => this.settle()
    window.addEventListener('scroll', move, { passive: true })
    // Sections change height as fonts and pictures arrive, and the pile lies on the last one.
    const observer = new ResizeObserver(() => this.settle(this.spot === 'bottom'))
    observer.observe(document.body)
    this.cleanup.push(() => {
      window.removeEventListener('scroll', move)
      observer.disconnect()
    })
  }

  /** Puts the canvas at the branch or at the pile, whichever is nearer, and draws it only when that changes. */
  private settle(redraw = false) {
    const { height } = this
    // Not the document's height: that would include the canvas itself, and a shorter page could never shrink.
    const page = document.getElementById('main')!.getBoundingClientRect().bottom + window.scrollY
    const pile = !!document.querySelector('[data-leaves="ground"]')
    const spot = this.hero && window.scrollY < height * 1.5 ? 'top' : pile && window.scrollY > page - height * 3.5 ? 'bottom' : 'away'
    if (spot === this.spot && !redraw) return
    this.spot = spot
    const top = spot === 'bottom' ? Math.floor(page - height) : 0
    this.canvas.style.top = `${top}px`
    this.canvas.style.visibility = spot === 'away' ? 'hidden' : ''
    if (spot === 'away') return
    for (const leaf of this.leaves) if (!leaf.home && !leaf.rest) leaf.mode = 'parked'
    this.renderStill(top, page)
  }

  private render() {
    if (this.renderer) this.draw(this.renderer)
  }

  /** The canopy and the pile, without the fall, as they look from this scroll position. */
  private renderStill(scroll: number, page: number) {
    this.scroll = scroll
    this.pageBottom = page - scroll
    for (const leaf of this.leaves) {
      if (leaf.home) {
        leaf.mode = 'canopy'
        leaf.scale = 1
        this.placeAtHome(leaf)
      } else if (leaf.rest) {
        leaf.mode = 'pile'
        leaf.turn = 0.55 + leaf.seed * 0.45
        leaf.x = leaf.rest.x
        leaf.y = this.pageBottom - leaf.rest.y
        leaf.rx = leaf.rest.rx
        leaf.rz = leaf.rest.rz
      }
    }
    this.render()
  }

  private draw(renderer: LeafRenderer) {
    const { data, height, width } = this
    let count = 0
    let shadowCount = 0
    // The light comes from the upper right, so shadows land below and to the left. They end with the hero.
    const strength = this.hero ? SHADOW.strength * Math.min(1, Math.max(0, 3.3 - (this.scroll / height) * 3.3)) : 0
    const across = width * (width < height ? SHADOW.narrow : SHADOW.wide)
    const down = height * SHADOW.down
    for (const leaf of this.leaves) {
      if (leaf.mode === 'parked' || leaf.scale < 0.01) continue
      const length = leaf.length * leaf.scale
      const hidden = leaf.y < -length || leaf.y > height + length || leaf.x < -length || leaf.x > width + length
      if (hidden && !strength) continue
      const cx = Math.cos(leaf.rx), sx = Math.sin(leaf.rx)
      const cy = Math.cos(leaf.ry), sy = Math.sin(leaf.ry)
      const cz = Math.cos(leaf.rz), sz = Math.sin(leaf.rz)
      let { x, y } = leaf
      if (leaf.mode === 'canopy' && leaf.scale < 1) {
        // Unfurl from the twig, not from the middle of the leaf.
        x = leaf.home!.x + (x - leaf.home!.x) * leaf.scale
        y = leaf.home!.y - this.scroll + (y - leaf.home!.y + this.scroll) * leaf.scale
      }
      const flutter = leaf.mode === 'pile' ? 0 : leaf.mode === 'canopy' ? 0.35 : 1
      // Rz * Rx * Ry, column by column.
      if (strength && !leaf.rest) {
        // Grow from the twig on the branch, and from the leaf itself once it has let go.
        const onBranch = leaf.home && leaf.mode === 'canopy'
        const fromX = onBranch ? leaf.home!.x + (x - leaf.home!.x) * SHADOW.scale : x
        const fromY = onBranch ? leaf.home!.y - this.scroll + (y - leaf.home!.y + this.scroll) * SHADOW.scale : y
        this.shadows.set([
          fromX + across, fromY + down, length * SHADOW.scale, shadowCount,
          cz * cy - sz * sx * sy, sz * cy + cz * sx * sy, -cx * sy,
          -sz * cx, cz * cx, sx,
          cz * sy + sz * sx * cy, sz * sy - cz * sx * cy, cx * cy,
          strength, leaf.curl, leaf.seed, flutter,
        ], shadowCount * FLOATS)
        shadowCount++
      }
      if (hidden) continue
      data.set([
        x, y, length, count,
        cz * cy - sz * sx * sy, sz * cy + cz * sx * sy, -cx * sy,
        -sz * cx, cz * cx, sx,
        cz * sy + sz * sx * cy, sz * sy - cz * sx * cy, cx * cy,
        leaf.turn, leaf.curl, leaf.seed, flutter,
      ], count * FLOATS)
      count++
    }
    renderer.draw(data, count, this.shadows, shadowCount, this.time)
  }
}
