import { useEffect, useRef } from 'react'
import { Arrow } from '../components/Icons'
import SplitHeading from '../components/SplitHeading'
import { leafMask } from '../lib/leaf'
import { paint } from '../lib/palette'
import { finePointer, gsap, reducedMotion } from '../lib/motion'
import { certificates } from '../resume'

/** A plain list. With a mouse, the certificate opens out of a leaf beside the pointer. */
export default function Certificates() {
  const list = useRef<HTMLUListElement>(null)
  const preview = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = list.current!
    const frame = preview.current!
    if (!finePointer) return
    const speed = reducedMotion ? 0 : 0.7
    const x = gsap.quickTo(frame, 'x', { duration: speed, ease: 'power3' })
    const y = gsap.quickTo(frame, 'y', { duration: speed, ease: 'power3' })
    const lean = gsap.quickTo(frame, 'rotation', { duration: speed * 1.4, ease: 'power3' })
    const images = [...frame.querySelectorAll('img')]
    const shape = { open: 0 }
    let shown = -1

    const paint = () => { 
      frame.style.clipPath = leafMask(shape.open)
      frame.style.visibility = shape.open < 0.02 ? 'hidden' : 'visible'
    }
    const show = (index: number) => {
      if (index === shown) return
      const first = shown < 0
      shown = index
      if (index >= 0) images.forEach((image, i) => { image.style.opacity = i === index ? '1' : '0' })
      gsap.killTweensOf(shape)
      // Moving to another row turns the leaf edge-on and back, so the change reads as a flip.
      if (index >= 0 && !first && !reducedMotion) shape.open = 0.1
      gsap.to(shape, { open: index < 0 ? 0 : 1, duration: reducedMotion ? 0 : index < 0 ? 0.35 : 0.7, ease: 'power3.out', onUpdate: paint, onComplete: paint })
    }
    const move = (event: PointerEvent) => {
      const row = (event.target as HTMLElement).closest<HTMLElement>('[data-row]')
      const half = frame.offsetWidth / 2
      x(Math.min(window.innerWidth - half * 2 - 16, event.clientX + 40))
      y(event.clientY - frame.offsetHeight / 2)
      if (!reducedMotion) lean(Math.max(-28, Math.min(28, event.movementX * 2.2)) + 8)
      show(row ? Number(row.dataset.row) : -1)
    }
    const hide = () => show(-1)
    paint()
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', hide)
    window.addEventListener('scroll', hide, { passive: true })
    return () => {
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', hide)
      window.removeEventListener('scroll', hide)
      gsap.killTweensOf([frame, shape])
    }
  }, [])

  return (
    <section id="certificates" tabIndex={-1} aria-labelledby="certificates-title" data-leaves="bark" data-bg="var(--color-bark)" data-fg="var(--color-sky)" style={paint('var(--color-bark)')} className="field text-sky outline-none">
      <div className="gutter pt-[12vh] pb-[18vh]">
        <SplitHeading id="certificates-title" className="text-[clamp(3.2rem,11.5vw,13rem)] text-sun">Certificates</SplitHeading>
        <ul ref={list} className="mt-[7vh] lg:ml-[16.5vw]">
          {certificates.map(({ name, issuer, date, description, url, image }, index) => (
            <li key={name} data-row={index}>
              <a href={url ?? image} target="_blank" rel="noopener noreferrer" className="group grid gap-x-8 gap-y-2 py-6 md:grid-cols-[1fr_15rem]">
                <span>
                  <span className="display block text-[clamp(1.7rem,3.1vw,3.4rem)] leading-[1.05] transition-colors duration-300 group-hover:text-sun">{name}</span>
                  <span className="mt-2.5 block max-w-[56ch] text-sky/80">{description}</span>
                </span>
                <span className="font-medium">
                  <span className="block">{issuer}</span>
                  <span className="block text-sky/80">{date}</span>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-sun">{url ? 'Verify on Credly' : 'View certificate'} <Arrow /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div ref={preview} aria-hidden="true" className="pointer-events-none fixed! top-0 left-0 z-40! hidden aspect-[0.72] h-[min(58vh,30rem)] bg-white md:block" style={{ visibility: 'hidden' }}>
          {certificates.map(({ name, image }) => (
            <img key={name} src={image} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-0" />
          ))}
        </div>
      </div>
    </section>
  )
}
