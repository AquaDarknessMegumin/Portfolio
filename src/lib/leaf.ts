/**
 * The talisay leaf. One outline shared by the WebGL leaves, the section wipes,
 * the portrait mask and the icons, so every leaf on the site is the same leaf.
 * v runs from 0 at the stem to 1 at the tip.
 */
export function halfWidth(v: number) {
  if (v <= 0 || v >= 1) return 0
  return 0.29 * Math.pow(Math.sin(Math.PI * Math.pow(v, 1.55)), 0.82)
}

const STEPS = 48
/** Widest part of the leaf, used as its centre of gravity. */
export const CENTRE = 0.62

/** Unit outline: tip down, centred on the widest point, length 1. */
const outline: [number, number][] = []
/** Points bunch up at both ends, where the curve is tightest. */
const along = (i: number) => (1 - Math.cos((Math.PI * i) / STEPS)) / 2
for (let i = 0; i <= STEPS; i++) outline.push([halfWidth(along(i)), along(i) - CENTRE])
for (let i = STEPS - 1; i > 0; i--) outline.push([-halfWidth(along(i)), along(i) - CENTRE])

export type LeafPose = { x: number; y: number; length: number; rotation: number; flip?: number }

/** CSS polygon() for a leaf at a pixel position. */
export function leafClip({ x, y, length, rotation, flip = 1 }: LeafPose) {
  const cos = Math.cos(rotation) * length
  const sin = Math.sin(rotation) * length
  let points = ''
  for (const [ox, oy] of outline) {
    const px = ox * flip
    points += `${points ? ',' : ''}${(x + px * cos - oy * sin).toFixed(1)}px ${(y + px * sin + oy * cos).toFixed(1)}px`
  }
  return `polygon(${points})`
}

/** CSS polygon() that fits a leaf to its own box. `open` 0 to 1 widens it from edge-on to flat. */
export function leafMask(open = 1) {
  return `polygon(${outline.map(([x, y]) => `${(50 + (x / 0.29) * 50 * open).toFixed(2)}% ${((y + CENTRE) * 100).toFixed(2)}%`).join(',')})`
}

/** SVG path of the outline in a 100-unit-long box, tip down, stem at the top. */
export const leafPath = `M${outline.map(([x, y]) => `${(29 + x * 100).toFixed(2)} ${((y + CENTRE) * 100).toFixed(2)}`).join('L')}Z`

/** Leaf length needed to cover a viewport completely when centred on it. */
export const coverLength = (width: number, height: number) => Math.hypot(width, height) * 2.5

const clamp = (n: number) => Math.min(1, Math.max(0, n))
export const between = (p: number, from: number, to: number) => clamp((p - from) / (to - from))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeInCubic = (t: number) => t * t * t

/** A leaf swings down to the middle of the screen, then grows until it is the screen. */
export function fallingPose(p: number, width: number, height: number, side = 1): LeafPose {
  const fall = between(p, 0, 0.55)
  const grow = easeInCubic(between(p, 0.42, 1))
  const small = Math.min(width * 0.62, height * 0.46)
  const swing = Math.sin(fall * Math.PI * 2.5) * (1 - fall)
  return {
    x: width / 2 + side * swing * width * 0.24,
    y: -small * 0.7 + (height / 2 + small * 0.7) * easeInOut(fall) ** 0.8,
    length: small + (coverLength(width, height) - small) * grow,
    rotation: side * (Math.cos(fall * Math.PI * 2.5) * 0.9 * (1 - fall) + 0.35 * (1 - grow)),
    flip: 0.35 + 0.65 * Math.abs(Math.cos(fall * Math.PI * 1.5 + Math.PI / 2)) ** 0.7,
  }
}
