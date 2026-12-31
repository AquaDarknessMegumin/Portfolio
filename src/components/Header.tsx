import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { profile } from '../resume'
import { gsap, pauseScroll, reducedMotion, resumeScroll } from '../lib/motion'
import { coverLength, leafClip } from '../lib/leaf'
import { LeafIcon } from './Icons'
import { LeafLink } from './Transition'

const links = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
]

/** The bar takes its colours from whichever section is under it, and steps aside while you read down. */
export default function Header() {
  const { pathname } = useLocation()
  const bar = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const marker = useRef<HTMLSpanElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let queued = 0
    const read = () => {
      queued = 0
      const element = bar.current
      if (!element) return
      let field: HTMLElement | undefined
      for (const candidate of document.querySelectorAll<HTMLElement>('[data-bg]')) {
        if (candidate.getBoundingClientRect().top <= 40) field = candidate
      }
      // Writing an unchanged value would still make the browser restyle the bar.
      const write = (key: string, value: string) => { if (element.dataset[key] !== value) element.dataset[key] = value }
      const bg = field?.dataset.bg ?? 'var(--color-sky)'
      const fg = field?.dataset.fg ?? 'var(--color-canopy)'
      if (element.dataset.colors !== bg + fg) {
        element.dataset.colors = bg + fg
        element.style.setProperty('--bar', bg)
        element.style.setProperty('--bar-text', fg)
      }

      let section = ''
      for (const { id } of links) {
        const target = document.getElementById(id)
        if (target && target.getBoundingClientRect().top <= window.innerHeight * 0.4) section = id
      }
      setActive(section)

      const y = window.scrollY
      if (Math.abs(y - last) > 6) {
        write('hidden', String(y > last && y > 200))
        last = y
      }
      write('top', String(y < 40))
    }
    const queue = () => { queued ||= requestAnimationFrame(read) }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(queued)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [pathname])

  // The marker leaf drifts to the current section's link, turning over once on the way.
  useEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)
      const leaf = marker.current
      if (!leaf) return
      if (!link) {
        gsap.to(leaf, { opacity: 0, y: 14, duration: 0.3 })
        return
      }
      const x = link.offsetLeft + link.offsetWidth / 2 - 6
      gsap.to(leaf, { x, duration: reducedMotion ? 0 : 0.9, ease: 'power3.inOut' })
      gsap.fromTo(leaf, { y: 0, rotation: 0 }, {
        keyframes: reducedMotion ? [] : [{ y: 9, rotation: 200, duration: 0.45 }, { y: 0, rotation: 360, duration: 0.45 }],
        opacity: 1,
      })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [active])

  const openMenu = () => {
    const dialog = menu.current!
    dialog.showModal()
    setMenuOpen(true)
    pauseScroll()
    if (reducedMotion) return
    const { innerWidth: width, innerHeight: height } = window
    const pose = { x: width - 40, y: 40, length: 0, rotation: 1.6 }
    gsap.to(pose, {
      x: width / 2, y: height / 2, length: coverLength(width, height), rotation: 0, duration: 0.8, ease: 'power3.inOut',
      onUpdate: () => { dialog.style.clipPath = leafClip(pose) },
      onComplete: () => { dialog.style.clipPath = 'none' },
    })
    gsap.fromTo(dialog.querySelectorAll('li'), { y: 60, rotation: 6, opacity: 0 }, { y: 0, rotation: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.05, delay: 0.35 })
  }
  const closeMenu = () => {
    // The dialog's own close event comes a moment later, after a link has already started to scroll.
    resumeScroll()
    menu.current?.close()
  }

  return (
    <>
      <header
        ref={bar}
        data-top="true"
        className="group/bar gutter fixed inset-x-0 top-0 z-50 flex h-[72px] items-center justify-between bg-(--bar) grain text-(--bar-text) transition-[transform,background-color,color] duration-500 ease-leaf focus-within:translate-y-0 data-[hidden=true]:-translate-y-full data-[top=true]:bg-transparent data-[top=true]:bg-none"
      >
        <LeafLink to="/" className="group flex min-h-11 items-center gap-2.5 text-lg font-semibold tracking-tight">
          <LeafIcon className="h-7 transition-transform duration-700 ease-leaf group-hover:rotate-180" veinColor="var(--bar)" />
          Shawn Nacario
        </LeafLink>
        <nav aria-label="Main navigation" className="relative hidden rounded-[1.8rem_0.4rem] px-3 transition-colors duration-500 group-data-[top=true]/bar:bg-(--bar-text) group-data-[top=true]/bar:text-(--bar) lg:block">
          <span ref={marker} aria-hidden="true" className="absolute top-0 left-0 opacity-0"><LeafIcon className="h-4 text-flame" veinColor="transparent" /></span>
          <ul ref={list} className="flex gap-1">
            {links.map(({ id, label }) => (
              <li key={id} data-id={id}>
                <LeafLink to={`/#${id}`} className="flex min-h-11 items-center px-3 pt-3 font-medium opacity-80 transition-opacity hover:opacity-100">{label}</LeafLink>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={openMenu} aria-expanded={menuOpen} aria-haspopup="dialog" className="min-h-11 cursor-pointer rounded-[1.4rem_0.3rem] px-4 text-lg font-semibold transition-colors duration-500 group-data-[top=true]/bar:bg-(--bar-text) group-data-[top=true]/bar:text-(--bar) lg:hidden">Menu</button>
      </header>

      <dialog
        ref={menu}
        aria-label="Menu"
        onClose={() => {
          setMenuOpen(false)
          resumeScroll()
        }}
        className="gutter m-0 h-dvh max-h-none w-screen max-w-none flex-col justify-between overflow-y-auto bg-canopy grain pt-3 pb-8 text-sky open:flex"
      >
        <div className="flex h-[48px] items-center justify-between text-lg font-semibold">
          Shawn Nacario
          <button type="button" onClick={closeMenu} className="min-h-11 cursor-pointer">Close</button>
        </div>
        <ul className="py-6 short:grid short:grid-cols-2 short:gap-x-8 short:py-2">
          {links.map(({ id, label }) => (
            <li key={id}><LeafLink to={`/#${id}`} onGo={closeMenu} className="display block py-[0.14em] text-[clamp(2.75rem,min(14vw,9.5vh),6rem)] short:text-[min(6.5vw,14vh)]">{label}</LeafLink></li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {profile.links.map(({ label, href }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="vein-link">{label}</a>)}
          <a href={`mailto:${profile.email}`} className="vein-link">Email</a>
        </div>
      </dialog>
    </>
  )
}
