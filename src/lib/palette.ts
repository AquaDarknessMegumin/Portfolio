import type { CSSProperties } from 'react'

/** Styles for a grainy gradient field: the colour itself plus its lighter and deeper neighbours from index.css. */
/**
 * Backing for a tall section with a sticky screen inside. With display scaling the two can end a fraction of a pixel apart,
 * so each end shows the colour of the section it touches instead of a thin line of the other one.
 */
export const backing = (top: string, bottom: string) => `linear-gradient(${top} 50%, ${bottom} 50%)`

export function paint(color: string): CSSProperties {
  const name = color.slice(4, -1)
  return { '--field': color, '--glow-a': `var(${name}-a)`, '--glow-b': `var(${name}-b)`, '--screen': `var(${name.replace('--color-', '--screen-')})` } as CSSProperties
}
