const SIZE = 128
const colors = ['sky', 'canopy', 'flame', 'sun', 'mist', 'bark', 'tide']

/** The same colour, see-through. Fading to plain `transparent` would pass through grey on a canvas. */
const clear = (hex: string) => `${hex}00`

/**
 * Draws each colour's `gradient-field` once, as a small picture for `screen-field` in index.css.
 * Full-screen sections that change every frame then stretch one picture instead of blending four gradients.
 * The numbers match `gradient-field` for a box the size of the screen.
 */
export function drawScreens() {
  const root = document.documentElement
  const theme = getComputedStyle(root)
  for (const color of colors) {
    const [field, glowA, glowB] = ['', '-a', '-b'].map(suffix => theme.getPropertyValue(`--color-${color}${suffix}`).trim())
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = SIZE
    const context = canvas.getContext('2d')
    // Without a picture, screen-field falls back to the gradients.
    if (!context || ![field, glowA, glowB].every(value => /^#[\da-f]{6}$/i.test(value))) continue
    context.scale(SIZE, SIZE)
    context.fillStyle = field
    context.fillRect(0, 0, 1, 1)

    for (const [glow, x, y, width, height] of [[glowB, 0.06, 0.77, 0.62, 0.66], [glowA, 0.88, 0.385, 0.58, 0.62]] as const) {
      const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1)
      gradient.addColorStop(0, glow)
      gradient.addColorStop(1, clear(glow))
      context.save()
      context.translate(x, y)
      context.scale(width, height)
      context.fillStyle = gradient
      context.fillRect(-2, -2, 4, 4)
      context.restore()
    }

    const edges = context.createLinearGradient(0, 0, 0, 1)
    edges.addColorStop(0, field)
    edges.addColorStop(0.26, clear(field))
    edges.addColorStop(0.74, clear(field))
    edges.addColorStop(1, field)
    context.fillStyle = edges
    context.fillRect(0, 0, 1, 1)

    canvas.toBlob(blob => {
      if (blob) root.style.setProperty(`--screen-${color}`, `url(${URL.createObjectURL(blob)}) 0 0 / 100% 100% no-repeat`)
    })
  }
}
