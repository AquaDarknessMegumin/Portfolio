import { useRef } from 'react'
import { gsap, SplitText, useMotion } from '../lib/motion'

type SplitHeadingProps = {
  children: string
  as?: 'h1' | 'h2' | 'h3'
  id?: string
  className?: string
}

/** Letters tip upright one after another, like leaves turning to the light. Screen readers get the whole string. */
export default function SplitHeading({ children, as: Tag = 'h2', id, className = '' }: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useMotion(ref, () => {
    const split = SplitText.create(ref.current!, { type: 'words,chars', mask: 'words', wordsClass: 'split' })
    gsap.from(split.chars, {
      yPercent: 115,
      rotation: 24,
      transformOrigin: '0% 100%',
      duration: 1,
      ease: 'power4.out',
      stagger: 0.028,
      scrollTrigger: { trigger: ref.current, start: 'top 86%', once: true },
    })
  })

  return <Tag ref={ref} id={id} tabIndex={-1} className={`display ${className}`}>{children}</Tag>
}
