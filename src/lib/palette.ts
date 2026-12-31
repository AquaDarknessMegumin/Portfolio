import type { CSSProperties } from 'react'

/** Styles for a grainy gradient field: the colour itself plus its lighter and deeper neighbours from index.css. */
export function paint(color: string): CSSProperties {
  const name = color.slice(4, -1)
  return { '--field': color, '--glow-a': `var(${name}-a)`, '--glow-b': `var(${name}-b)`, '--screen': `var(${name.replace('--color-', '--screen-')})` } as CSSProperties
}
