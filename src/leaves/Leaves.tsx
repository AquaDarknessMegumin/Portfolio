import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import { reducedMotion } from '../lib/motion'
import { LeafField } from './LeafField'

/** The leaves live behind the text and in front of the colour, on every page. */
export default function Leaves({ delay }: { delay: number }) {
  const host = useRef<HTMLDivElement>(null)
  const field = useRef<LeafField | null>(null)
  const { pathname } = useLocation()
  const startDelay = useRef(delay)

  useEffect(() => {
    const leaves = new LeafField(host.current!, reducedMotion, startDelay.current)
    field.current = leaves
    return () => {
      leaves.destroy()
      field.current = null
    }
  }, [])

  const shownPath = useRef(pathname)
  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    field.current?.grow()
  }, [pathname])

  return <div ref={host} aria-hidden="true" />
}
