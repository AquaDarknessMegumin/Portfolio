import type { CSSProperties } from 'react'
import { leafPath } from '../lib/leaf'

export function Arrow({ direction = 'out', className = 'size-[1.1em]' }: { direction?: 'out' | 'down' | 'right'; className?: string }) {
  const path = { out: 'M6 18 18 6M8 6h10v10', down: 'M12 4v16m-6-6 6 6 6-6', right: 'M4 12h16m-6-6 6 6-6 6' }[direction]
  return (
    <svg aria-hidden="true" className={`shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d={path} />
    </svg>
  )
}

/** Side veins in the 58 by 100 leaf box, alternating from the midrib to the edge. */
const veins = [0.24, 0.36, 0.48, 0.6, 0.72].map(v => {
  const y = v * 100
  const reach = 22 - Math.abs(v - 0.52) * 30
  return `M29 ${y}Q${29 + reach * 0.6} ${y + 3} ${29 + reach} ${y + 11}M29 ${y}Q${29 - reach * 0.6} ${y + 3} ${29 - reach} ${y + 11}`
}).join('')

/** `bare` leaves out the leaf itself and draws only the veins and stem. */
export function LeafIcon({ className = '', style, bare = false, veinColor = 'var(--color-sky)' }: { className?: string; style?: CSSProperties; bare?: boolean; veinColor?: string }) {
  return (
    <svg aria-hidden="true" className={className} style={style} viewBox="0 -10 58 110" fill="none">
      {!bare && <path d={leafPath} fill="currentColor" />}
      <path data-vein d="M29 -9V92" stroke={veinColor} strokeWidth="1.8" pathLength={1} />
      <path data-vein d={veins} stroke={veinColor} strokeWidth="1.1" pathLength={1} />
      <path d="M29 -9V4" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}
