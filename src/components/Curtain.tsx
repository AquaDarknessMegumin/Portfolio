import { useRef } from 'react'
import { between, fallingPose, leafClip } from '../lib/leaf'
import { reducedMotion, useProgress } from '../lib/motion'
import { paint } from '../lib/palette'

type CurtainProps = {
  from: string
  to: string
  /** Text colours before and after the leaf passes. */
  fromText: string
  toText: string
  before: string
  after: string
  side?: 1 | -1
}

/** A leaf falls between two sections and grows until it becomes the next one. */
export default function Curtain({ from, to, fromText, toText, before, after, side = 1 }: CurtainProps) {
  const wrapper = useRef<HTMLDivElement>(null)
  const leaf = useRef<HTMLDivElement>(null)
  const line = 'display absolute inset-0 flex items-center justify-center px-[6vw] text-center text-[clamp(3rem,9.5vw,11rem)]'

  useProgress(wrapper, progress => {
    if (!leaf.current || !wrapper.current) return
    const width = document.documentElement.clientWidth
    leaf.current.style.clipPath = progress >= 0.97 ? 'none' : leafClip(fallingPose(between(progress, 0.06, 0.94), width, window.innerHeight, side))
    const turned = progress > 0.75
    if (wrapper.current.dataset.bg !== (turned ? to : from)) {
      wrapper.current.dataset.fg = turned ? toText : fromText
      wrapper.current.dataset.bg = turned ? to : from
    }
  })

  if (reducedMotion) {
    return (
      <div data-bg={to} data-fg={toText} data-leaves="none" className="field" style={{ ...paint(to), color: toText }}>
        <p className="display px-[6vw] py-[18vh] text-center text-[clamp(3rem,8vw,9rem)]">{before} {after}</p>
      </div>
    )
  }

  return (
    <div ref={wrapper} data-bg={from} data-fg={fromText} data-leaves="open" className="relative h-[270vh]" style={{ backgroundColor: from }}>
      <div className="gradient-field sticky top-0 h-screen overflow-hidden" style={paint(from)}>
        <p className={line} style={{ color: fromText }}><span className="max-w-[11ch]">{before}</span></p>
        <div ref={leaf} className="gradient-field absolute inset-0" style={{ ...paint(to), color: toText, clipPath: 'polygon(0 0,0 0,0 0)' }}>
          <p className={line}><span className="max-w-[11ch]">{after}</span></p>
        </div>
      </div>
      <div className="absolute inset-x-0 -bottom-px h-px" style={{ backgroundColor: to }} />
    </div>
  )
}
