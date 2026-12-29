import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { createBrowserRouter, Link, NavLink, Outlet, RouterProvider, ScrollRestoration, useLocation } from 'react-router'
import ProjectArtwork from './ProjectArtwork'
import SkillLogo from './SkillLogo'
import { certificates, education, experiences, profile, projects, skills } from './resume'
import type { Project } from './resume'

const profileSections = [
  { id: 'about', label: 'About', number: '02', preview: 'Software engineer and aspiring AI engineer building responsive web and mobile applications.', tone: 'bg-ink text-paper' },
  { id: 'certificates', label: 'Certificates', number: '03', preview: 'Cisco networking and cybersecurity certificates, web design training, and a tech and AI immersion in Vietnam.', tone: 'bg-paper text-ink' },
  { id: 'technical-skills', label: 'Technical Skills', number: '04', preview: 'React, Next.js, TypeScript, React Native, and the databases, APIs, and tools behind them.', tone: 'bg-ink text-paper' },
  { id: 'experiences', label: 'Experiences', number: '05', preview: 'IT support internship at MedSpecialized, Inc., covering the help desk, hardware, networking, and asset management.', tone: 'bg-paper text-ink' },
] as const

function Arrow({ direction = 'diagonal', className = '' }: { direction?: 'diagonal' | 'down' | 'up'; className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={direction === 'down' ? 'M12 3v17m-7-7 7 7 7-7' : direction === 'up' ? 'M12 21V4m-7 7 7-7 7 7' : 'M5 19 19 5M7 5h12v12'} />
    </svg>
  )
}

function Star({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="26" height="26" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="2.7">
      <path d="M20 0v40M0 20h40M5.86 5.86l28.28 28.28m0-28.28L5.86 34.14" />
    </svg>
  )
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`}
    >
      {children}
    </div>
  )
}

const meta = 'font-mono text-[0.8rem] uppercase tracking-[0.12em]'
const gutter = 'px-5 sm:px-8 lg:px-[4vw]'
const navLink = 'inline-flex min-h-10 items-center transition-colors'
const primaryNavLink = `${navLink} relative z-10 min-h-9 min-w-9 whitespace-nowrap rounded-full px-3.5 text-[0.75rem] tracking-[0.09em] transition-colors duration-300 ease-out hover:bg-paper/10 hover:text-acid aria-[current=page]:font-bold aria-[current=page]:text-ink aria-[current=page]:hover:bg-transparent aria-[current=page]:hover:text-ink`
const featuredProjects = projects.filter(project => project.featured)

const atAGlance = [
  { label: 'Web & mobile', detail: `${projects.length} projects across React, Next.js, and React Native`, href: '/projects' },
  { label: 'IT operations', detail: 'Help desk, device setup, and network troubleshooting', href: '/experiences' },
  { label: 'Education & training', detail: `University of San Carlos Dean’s Lister · ${certificates.length} certificates`, href: '/about' },
]

function ProjectImage({ project, screenshot }: { project: Project; screenshot?: NonNullable<Project['screenshots']>[number] }) {
  const [failed, setFailed] = useState(false)
  const isVertical = screenshot?.src.includes('g-fitness-android')
  return screenshot && !failed ? (
    <div className="relative aspect-[5/3] max-h-[65svh] w-full overflow-hidden bg-ink">
      {isVertical && (
        <img
          src={screenshot.src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none absolute inset-0 size-full scale-110 object-cover opacity-35 blur-xl transition-transform duration-700 ease-out group-hover:scale-125"
        />
      )}
      <img
        src={screenshot.src}
        alt={screenshot.alt}
        loading="lazy"
        onError={() => setFailed(true)}
        className={
          isVertical
            ? 'relative z-10 size-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]'
            : 'size-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]'
        }
      />
    </div>
  ) : (
    <div className="relative">
      <ProjectArtwork kind={project.artwork} />
      <span className="absolute top-3 left-3 rounded-full border border-paper/30 bg-ink/90 px-2.5 py-1 font-mono text-xs text-paper">{failed ? 'Screenshot unavailable' : 'Placeholder image'}</span>
    </div>
  )
}

function ProjectCard({ project, index, heading: Heading = 'h3' }: { project: Project; index: number; heading?: 'h2' | 'h3' }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const openPreview = () => dialog.current?.showModal()

  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-ink/15 bg-[#fffcf4] shadow-[0_2px_10px_rgba(20,21,18,0.04)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-ink/40 hover:shadow-[0_20px_40px_-15px_rgba(20,21,18,0.18)]">
      <button type="button" onClick={openPreview} aria-label={`Preview ${project.name}`} aria-haspopup="dialog" className="block w-full cursor-pointer overflow-hidden text-left focus-visible:z-10 focus-visible:outline-offset-[-3px] focus-visible:outline-acid">
        <ProjectImage project={project} screenshot={project.screenshots?.[0]} />
      </button>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-3">
          <Heading className="font-display text-4xl leading-none font-extrabold uppercase tracking-tight lg:text-[2.75rem]">{project.name}</Heading>
          <span aria-hidden="true" className="rounded-full bg-ink/6 px-2.5 py-1 font-mono text-xs font-medium text-ink/70">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.08em] text-ink/65">{project.category}</p>
        <p className="mt-3 mb-5 text-[0.95rem] leading-relaxed text-ink/85">{project.highlight}</p>
        <ul aria-label="Technology stack" className="mt-auto flex flex-wrap gap-1.5">
          {project.stack.split(', ').map(item => (
            <li key={item} className="rounded-full border border-ink/15 bg-paper/70 px-3 py-1 text-xs font-medium text-ink/85">{item}</li>
          ))}
        </ul>
        {(project.demoUrl || project.repositoryUrl) && (
          <div className="mt-5 border-t border-ink/10 pt-4">
            <a
              href={project.demoUrl ?? project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-paper transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-acid hover:text-ink hover:shadow-md active:scale-[0.98]"
            >
              View Project
              <Arrow className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          </div>
        )}
      </div>
      <dialog ref={dialog} aria-labelledby={titleId} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overflow-auto overscroll-contain rounded-3xl border border-ink/20 bg-paper text-ink shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-xs">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-ink/15 bg-paper/95 p-4 backdrop-blur-md sm:px-6">
          <h2 id={titleId} className="font-display text-3xl leading-none font-extrabold uppercase sm:text-4xl">{project.name}</h2>
          <form method="dialog">
            <button autoFocus className="min-h-10 cursor-pointer rounded-full border border-ink/25 bg-white/60 px-4 text-sm font-bold transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-ink hover:bg-acid active:scale-[0.97]">Close</button>
          </form>
        </div>
        <div className="space-y-4 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink/65">{project.category}</p>
          <p className="leading-relaxed">{project.highlight}</p>
          <div className="overflow-hidden rounded-2xl border border-ink/15">
            {project.screenshots?.length ? project.screenshots.map(screenshot => (
              <ProjectImage key={screenshot.src} project={project} screenshot={screenshot} />
            )) : <ProjectImage project={project} />}
          </div>
          <p className="text-sm"><strong>Tech stack:</strong> {project.stack}</p>
          {(project.demoUrl || project.repositoryUrl) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {project.demoUrl && (
                <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-paper transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-acid hover:text-ink">
                  Live demo <Arrow className="size-4" />
                </a>
              )}
              {project.repositoryUrl && (
                <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/30 px-5 text-sm font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-ink hover:bg-ink/5">
                  Source code <Arrow className="size-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </dialog>
    </article>
  )
}

function HeaderSocialLinks() {
  const icons = {
    GitHub: <path fill="currentColor" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.25.77-.54v-2.08c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1.01 1.72 2.64 1.22 3.29.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.8 10.8 0 0 1 5.63 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.69.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z" />,
    LinkedIn: <path fill="currentColor" d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9.5h3V19ZM6.5 8.25a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.75c0-1.13-.02-2.58-1.58-2.58-1.59 0-1.83 1.23-1.83 2.5V19h-3V9.5h2.88v1.3h.04a3.16 3.16 0 0 1 2.85-1.57c3.05 0 3.64 2 3.64 4.6V19Z" />,
    Email: <path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" d="M3 5h18v14H3zm0 1 9 7 9-7" />,
  }
  const links = [...profile.links].reverse().concat({ label: 'Email', href: `mailto:${profile.email}` })

  return (
    <nav aria-label="Social and email links" className="flex items-center gap-0.5">
      {links.map(({ label, href }) => (
        <a key={label} href={href} aria-label={label} title={label} className="grid size-10 place-items-center rounded-full text-paper/80 transition-all duration-300 hover:-translate-y-0.5 hover:bg-paper/10 hover:text-acid">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">{icons[label as keyof typeof icons]}</svg>
        </a>
      ))}
    </nav>
  )
}

function Header() {
  const { pathname } = useLocation()
  const leavingPage = pathname !== '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const mobileNavId = useId()
  const navRef = useRef<HTMLElement>(null)
  const [pill, setPill] = useState<{ left: number; width: number; ready: boolean }>({ left: 0, width: 0, ready: false })
  const closeMenu = () => {
    setMenuOpen(false)
    menuButton.current?.focus({ preventScroll: true })
  }

  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const active = nav.querySelector<HTMLAnchorElement>('[aria-current="page"]')
    if (!active) {
      setPill(prev => ({ ...prev, width: 0 }))
      return
    }
    setPill({ left: active.offsetLeft, width: active.offsetWidth, ready: true })
  }, [pathname])

  return (
    <header className={`${gutter} site-header relative z-30 border-b border-paper/12 bg-ink/95 backdrop-blur-md`} onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) closeMenu()
    }}>
      <div className="grid min-h-[76px] grid-cols-[1fr_auto] items-center gap-x-2 lg:min-h-[84px] lg:grid-cols-[1fr_auto_auto] lg:gap-x-5 xl:grid-cols-[1fr_auto_1fr]">
        <Link to="/" viewTransition={leavingPage} className="group col-start-1 row-start-1 inline-flex min-h-11 w-fit items-center gap-2.5 text-[0.95rem] font-bold uppercase tracking-[0.09em] transition-colors duration-300 hover:text-acid">
          <Star className="size-[21px] text-acid transition-transform duration-500 ease-out group-hover:rotate-90" />
          Shawn
        </Link>
        <nav ref={navRef} aria-label="Main navigation" className={`${meta} relative hidden items-center gap-1 lg:col-start-2 lg:row-start-1 lg:flex`}>
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-acid ${pill.ready ? 'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]' : ''} ${pill.width > 0 ? 'opacity-100' : 'opacity-0'}`}
            style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
          />
          <NavLink to="/projects" viewTransition={pathname !== '/projects'} className={primaryNavLink}>Projects</NavLink>
          {profileSections.map(({ id, label }) => (
            <NavLink key={id} to={`/${id}`} viewTransition={pathname !== `/${id}`} className={primaryNavLink}>{label}</NavLink>
          ))}
        </nav>
        <div className="col-start-2 row-start-1 flex items-center justify-self-end sm:gap-2 lg:col-start-3">
          <HeaderSocialLinks />
          <Link to="/#contact" viewTransition={leavingPage} className={`${meta} group/cta hidden min-h-10 items-center gap-2 rounded-full border border-paper/35 bg-paper/[0.04] px-4 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-acid hover:bg-acid hover:text-ink active:scale-[0.98] lg:inline-flex`}>
            Get in touch <Arrow className="size-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
          </Link>
          <button ref={menuButton} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls={mobileNavId} onClick={() => setMenuOpen(!menuOpen)} className={`${meta} my-2 inline-flex min-h-10 min-w-10 items-center justify-center gap-2.5 rounded-full border border-paper/30 bg-ink px-3 transition-all duration-300 hover:border-acid sm:px-4 lg:hidden`}>
            <span className="hidden sm:inline">{menuOpen ? 'Close' : 'Menu'}</span>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d={menuOpen ? 'm5 5 14 14M19 5 5 19' : 'M4 8h16M4 16h16'} /></svg>
          </button>
        </div>
      </div>
      <nav id={mobileNavId} aria-label="Mobile navigation" hidden={!menuOpen} className={`${meta} absolute inset-x-5 top-full mt-2 max-h-[70dvh] overflow-auto rounded-2xl border border-paper/20 bg-ink/95 p-3 shadow-2xl backdrop-blur-lg sm:inset-x-8 lg:hidden`}>
        {[{ id: 'projects', label: 'Projects' }, ...profileSections].map(({ id, label }) => (
          <NavLink key={id} to={`/${id}`} onClick={closeMenu} viewTransition={pathname !== `/${id}`} className={`${primaryNavLink} w-full rounded-xl px-3 py-2.5 aria-[current=page]:bg-acid aria-[current=page]:text-ink`}>{label}</NavLink>
        ))}
        <Link to="/#contact" onClick={closeMenu} viewTransition={leavingPage} className={`${navLink} mt-2 w-full justify-center gap-2 rounded-full bg-acid px-4 font-bold text-ink`}>Get in touch <Arrow className="size-4" /></Link>
      </nav>
    </header>
  )
}

function Home() {
  const [portraitFailed, setPortraitFailed] = useState(false)

  return (
    <main>
      <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[max(640px,calc(100svh-84px))] flex-col overflow-hidden bg-ink text-paper">
        {!portraitFailed ? (
          <img
            src={`${import.meta.env.BASE_URL}shawn-portrait.webp`}
            alt={`Portrait of ${profile.name}`}
            onError={() => setPortraitFailed(true)}
            fetchPriority="high"
            className="absolute top-0 right-0 -z-30 h-[min(64%,34rem)] w-full object-cover object-top sm:w-[70%] md:h-full md:w-[57%] md:object-[center_22%] md:[mask-image:linear-gradient(to_right,transparent,black_32%)]"
          />
        ) : (
          <div className="absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_80%_40%,#45463b,#161715_65%)]">
            <Star className="absolute top-[24%] right-[12%] size-[25vw] text-[#78795c]" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(180deg,#141512_8%,transparent_28%,transparent_36%,#141512_72%)] md:bg-[linear-gradient(90deg,rgba(20,21,18,.28)_55%,transparent_82%),linear-gradient(0deg,#141512,transparent_32%,transparent_82%,rgba(20,21,18,.55))]" />

        <div className={`${gutter} flex flex-1 flex-col items-start justify-end pt-52 pb-8 sm:pt-64 sm:pb-10 md:justify-center md:py-12`}>
          <p className={`${meta} animate-hero-rise mb-5 flex items-center gap-3 text-acid sm:mb-6`}>
            <span className="h-px w-8 bg-current sm:w-10" />
            {profile.name}
          </p>
          <h1 id="hero-title" tabIndex={-1} className="animate-hero-rise-delay-1 font-display text-[clamp(3.65rem,14vw,7.5rem)] leading-[0.82] font-extrabold tracking-[-0.025em] uppercase md:text-[clamp(5.75rem,min(10.5vw,19svh),13rem)]">
            <span className="block">Software</span>
            <span className="mt-[0.06em] block text-acid">Engineer</span>
          </h1>
          <p className="animate-hero-rise-delay-2 mt-6 max-w-[29rem] text-base leading-relaxed text-paper/85 sm:text-lg">
            Driven to combine strong software engineering fundamentals with modern AI tools and intelligent workflows to solve practical problems.
          </p>
          <div className="animate-hero-rise-delay-3 mt-7 flex flex-wrap items-center gap-3.5">
            <Link to="/#projects" className={`${meta} group/btn inline-flex min-h-12 items-center gap-2.5 rounded-full bg-acid px-6 font-bold text-ink shadow-[0_8px_24px_-6px_rgba(237,252,101,0.4)] transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-paper hover:shadow-lg active:scale-[0.98]`}>
              Featured projects <Arrow direction="down" className="size-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
            </Link>
            {profile.resumeUrl ? (
              <a href={profile.resumeUrl} download className={`${meta} inline-flex min-h-12 items-center gap-2.5 rounded-full border border-paper/35 bg-paper/[0.04] px-6 backdrop-blur-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:border-acid hover:text-acid active:scale-[0.98]`}>
                Download résumé <Arrow direction="down" className="size-4" />
              </a>
            ) : (
              <span className={`${meta} inline-flex min-h-12 items-center rounded-full border border-paper/25 bg-paper/[0.03] px-5 text-paper/75`}>Résumé coming soon</span>
            )}
          </div>
        </div>

        <footer className={`${gutter} relative`}>
          <div className={`${meta} flex min-h-[72px] items-center justify-between gap-4 border-t border-paper/15 text-paper/75 sm:min-h-[82px]`}>
            <span>Web &amp; mobile</span>
            <span className="inline-flex items-center gap-2.5 text-paper">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-acid opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-acid" />
              </span>
              Cebu, Philippines
            </span>
          </div>
        </footer>
      </section>

      <section aria-labelledby="overview-title" className={`${gutter} border-t border-paper/10 bg-[#1b1d18] py-8 text-paper lg:py-10`}>
        <Reveal className="grid items-center gap-5 lg:grid-cols-[minmax(8rem,0.45fr)_2fr] lg:gap-8">
          <h2 id="overview-title" className={`${meta} text-acid`}>At a glance</h2>
          <ul className="grid gap-3.5 md:grid-cols-3">
            {atAGlance.map(({ label, detail, href }) => (
              <li key={label}>
                <Link to={href} viewTransition className="group flex h-full items-start justify-between gap-3 rounded-2xl border border-paper/10 bg-paper/[0.03] p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-acid/50 hover:bg-paper/[0.07]">
                  <span>
                    <span className="block font-bold text-paper transition-colors group-hover:text-acid">{label}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-paper/70">{detail}</span>
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-paper/15 text-acid transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                    <Arrow className="size-3.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="projects" tabIndex={-1} aria-labelledby="featured-projects-title" className={`${gutter} bg-paper py-16 text-ink lg:py-22`}>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className={`${meta} text-ink/65`}>01 / Portfolio</p>
              <h2 id="featured-projects-title" className="mt-2 font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.9] font-extrabold uppercase">Featured projects</h2>
            </div>
            <p className="max-w-sm leading-relaxed text-ink/75">Three team projects I helped build across web and mobile—click any preview to inspect details or open the live build.</p>
          </div>
          <div className="mt-9 grid items-stretch gap-6 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3">
            {featuredProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}
          </div>
          <Link to="/projects" viewTransition className={`${meta} group/all mt-9 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ink px-6 font-bold text-paper shadow-sm transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-acid hover:text-ink hover:shadow-lg active:scale-[0.98]`}>
            View all projects <Arrow className="size-4 transition-transform duration-300 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5" />
          </Link>
        </Reveal>
      </section>

      <section id="profile" aria-label="Portfolio previews" className={`${gutter} border-t border-paper/10 bg-[#181a15] py-14 text-paper lg:py-20`}>
        <Reveal>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={`${meta} text-acid`}>Explore more</p>
              <h2 className="mt-2 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-extrabold uppercase">Background &amp; skills</h2>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {profileSections.map(({ id, label, number, preview }) => (
              <Link key={id} id={id} to={`/${id}`} viewTransition className="group relative flex flex-col justify-between rounded-2xl border border-paper/12 bg-paper/[0.03] p-6 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-acid/60 hover:bg-paper/[0.07] hover:shadow-[0_18px_36px_-15px_rgba(0,0,0,0.6)] lg:p-8">
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full bg-acid/15 px-3 py-1 font-mono text-xs font-medium text-acid">{number} / Section</span>
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-paper/20 text-paper transition-all duration-300 group-hover:border-acid group-hover:bg-acid group-hover:text-ink">
                    <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-extrabold uppercase transition-colors group-hover:text-acid">{label}</h3>
                  <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-paper/70">{preview}</p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className={`${gutter} bg-ink pt-10 text-paper lg:pt-14`}>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-3xl bg-acid px-6 py-10 text-ink shadow-xl sm:px-10 lg:px-14 lg:py-14">
            <Star className="pointer-events-none absolute right-[-3vw] bottom-[-12vw] -z-10 hidden size-[34vw] text-ink/10 sm:block" />
            <p className={`${meta} text-ink/75`}>06 / Contact</p>
            <h2 id="contact-title" className="mt-2 font-display text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.9] font-extrabold uppercase">Let’s talk.</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/85">Hiring for a software development role? I’d love to hear what your team is building.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a href={`mailto:${profile.email}`} className="group/mail inline-flex min-h-12 max-w-full items-center gap-3 rounded-full bg-ink px-6 py-2.5 text-sm font-bold text-acid shadow-md transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-[#2a2d22] hover:shadow-xl active:scale-[0.98] sm:text-base">
                <span className="break-all">{profile.email}</span>
                <Arrow className="size-4 shrink-0 transition-transform duration-300 group-hover/mail:translate-x-0.5 group-hover/mail:-translate-y-0.5" />
              </a>
              <ul aria-label="Social links" className="flex flex-wrap gap-2.5">
                {profile.links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/25 bg-ink/[0.06] px-4 text-sm font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-acid">
                      {label} <Arrow className="size-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <div className={`${meta} flex min-h-20 flex-wrap items-center justify-between gap-x-5 text-paper/65`}>
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top" className="inline-flex min-h-10 items-center gap-2 rounded-full px-3 transition-colors hover:text-acid">Back to top <Arrow direction="up" className="size-4" /></a>
        </div>
      </section>
    </main>
  )
}

type ProfileSection = (typeof profileSections)[number]

function ProfileContent({ id }: { id: ProfileSection['id'] }) {
  switch (id) {
    case 'about': {
      const yearsCoding = Math.max(1, new Date().getFullYear() - 2022)
      const totalTech = new Set(skills.flatMap(group => group.items)).size
      return (
        <div className="grid gap-6 lg:grid-cols-[320px_1fr] lg:items-start lg:gap-7">
          <aside className="flex flex-col justify-between rounded-3xl border border-paper/12 bg-paper/[0.04] p-6">
            <div>
              <div className="overflow-hidden rounded-2xl border border-paper/12 bg-ink">
                <img
                  src={`${import.meta.env.BASE_URL}shawn-portrait.webp`}
                  alt={`Portrait of ${profile.name}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover object-top"
                />
              </div>
              <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-acid/15 px-3 py-1 font-mono text-xs font-medium text-acid">
                <span className="size-2 rounded-full bg-acid" />
                Open to opportunities
              </span>
              <h2 className="mt-4 text-2xl font-bold">{profile.name}</h2>
              <p className="mt-1.5 text-sm text-paper/70">{profile.location}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-paper/12 pt-5">
                <div className="rounded-2xl border border-paper/10 bg-ink/40 p-3.5">
                  <p className="font-display text-3xl leading-none font-extrabold text-acid">{yearsCoding}+</p>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/65">Years coding</p>
                </div>
                <div className="rounded-2xl border border-paper/10 bg-ink/40 p-3.5">
                  <p className="font-display text-3xl leading-none font-extrabold text-acid">{totalTech}</p>
                  <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.08em] text-paper/65">Technologies</p>
                </div>
              </div>
              <div className="mt-5 border-t border-paper/12 pt-5">
                <p className={`${meta} text-paper/55`}>Languages</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {['English', 'Filipino', 'Cebuano'].map(lang => (
                    <li key={lang} className="rounded-full border border-paper/15 bg-paper/[0.04] px-3 py-1 text-xs font-medium">{lang}</li>
                  ))}
                </ul>
              </div>
            </div>
            <Link to="/projects" viewTransition className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-acid px-5 text-sm font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-paper">
              Explore my projects <Arrow className="size-4" />
            </Link>
          </aside>

          <div className="space-y-8 lg:pt-2">
            <div>
              <p className={`${meta} text-acid`}>Profile</p>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-paper/85 sm:text-lg">
                <p>
                  Software Engineer and aspiring AI Engineer building responsive web and mobile applications across React, Next.js, TypeScript, React Native, and relational/cloud databases. Driven to combine strong software engineering fundamentals with modern AI tools and intelligent workflows to solve practical problems.
                </p>
                <p>
                  From designing reliable backend APIs and structured data models to crafting intuitive user interfaces, I focus on writing clean, maintainable code. Always curious and continuously exploring emerging AI technologies, I aim to build smarter, user-focused applications that make a real impact.
                </p>
              </div>
            </div>

            <div className="border-t border-paper/12 pt-7">
              <p className={`${meta} text-acid`}>What I Focus On</p>
              <ul className="mt-5 grid gap-6 sm:grid-cols-3">
                {[
                  { title: 'Full-Stack Web & Mobile', desc: 'React, Next.js, TypeScript, and React Native apps built for real workflows.' },
                  { title: 'APIs & Data Modeling', desc: 'Clean REST endpoints, authentication, and relational or cloud databases.' },
                  { title: 'AI-Assisted Workflows', desc: 'Integrating modern AI tools to build smarter, faster user experiences.' },
                ].map(({ title, desc }) => (
                  <li key={title} className="border-l-2 border-acid/60 pl-4">
                    <h3 className="text-base font-bold text-paper">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper/70">{desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <section aria-labelledby="education-title" className="border-t border-paper/12 pt-7">
              <h2 id="education-title" className={`${meta} text-acid`}>Education</h2>
              <ul className="mt-5 grid gap-5 sm:grid-cols-2">
                {education.map(({ school, course, dates, distinction }) => (
                  <li key={school} className="rounded-2xl border border-paper/12 bg-paper/[0.03] p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-acid/40">
                    <span className="inline-block rounded-full bg-acid/15 px-2.5 py-0.5 font-mono text-xs text-acid">{dates}</span>
                    <h3 className="mt-3 text-lg font-bold">{school}</h3>
                    <p className="mt-1 text-sm text-paper/75">{course}</p>
                    <p className="mt-3 text-xs font-bold uppercase tracking-[0.06em] text-acid">{distinction}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      )
    }
    case 'certificates':
      return (
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certificates.map(({ name, issuer, date, description, url, image }) => {
            const href = url ?? image
            return (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 bg-[#fffcf4] p-6 text-ink shadow-[0_2px_10px_rgba(20,21,18,0.04)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-ink/40 hover:shadow-[0_18px_36px_-12px_rgba(20,21,18,0.16)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-block rounded-full bg-ink/6 px-3 py-1 font-mono text-xs font-medium text-ink/70">{date}</span>
                      {image && (
                        <img
                          src={image}
                          alt={`Preview of ${name} certificate`}
                          loading="lazy"
                          className="h-16 w-20 shrink-0 rounded-xl border border-ink/15 bg-white object-contain p-1.5 shadow-sm transition-all duration-500 ease-out group-hover:scale-105 group-hover:shadow-md"
                        />
                      )}
                    </div>
                    <h2 className="mt-4 text-xl leading-snug font-bold">{name}</h2>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.06em] text-ink/60">{issuer}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/80">{description}</p>
                  </div>
                  <div className="mt-6 flex items-center justify-end border-t border-ink/10 pt-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] text-paper transition-colors duration-300 group-hover:bg-acid group-hover:text-ink">
                      {url ? 'Verify on Credly' : 'View certificate'}
                      <Arrow className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>
      )
    case 'technical-skills':
      return (
        <div className="grid gap-x-8 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ name, items }, index) => (
            <section key={name} className="border-t border-paper/15 pt-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="rounded-full bg-acid/15 px-2.5 py-0.5 font-mono text-xs font-medium text-acid">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display text-2xl leading-none font-extrabold uppercase">
                    {name}
                  </h2>
                </div>
                <span className="font-mono text-xs text-paper/45">{items.length}</span>
              </div>
              <ul className="mt-5 flex flex-wrap gap-3">
                {items.map(item => (
                  <li
                    key={item}
                    className="group inline-flex items-center gap-3 rounded-xl border border-paper/12 bg-paper/[0.05] px-4 py-2.5 text-paper transition-all duration-500 ease-out hover:-translate-y-1 hover:border-acid/60 hover:bg-paper/[0.09] hover:shadow-[0_10px_24px_-8px_rgba(237,252,101,0.2)]"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/95 p-1 shadow-xs transition-transform duration-300 group-hover:scale-105">
                      <SkillLogo name={item} className="size-5" />
                    </span>
                    <span className="text-sm font-medium text-paper/90 transition-colors group-hover:text-acid sm:text-[0.95rem]">{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )
    case 'experiences':
      return (
        <div className="grid gap-6 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-7">
          <aside className="rounded-3xl bg-ink p-6 text-paper shadow-lg">
            <span className="inline-flex items-center gap-2 rounded-full bg-acid/15 px-3 py-1 font-mono text-xs font-medium text-acid">
              <span className="size-2 rounded-full bg-acid" />
              Industry Experience
            </span>
            <h2 className="mt-5 font-display text-3xl leading-none font-extrabold uppercase">IT Operations &amp; Support</h2>
            <p className="mt-2 text-sm leading-relaxed text-paper/75">
              Hands-on enterprise IT support spanning workstation deployment, hardware maintenance, networking, and cloud fundamentals.
            </p>
            <div className="mt-6 border-t border-paper/15 pt-5">
              <p className={`${meta} text-paper/55`}>Core Focus Areas</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {['Help Desk', 'Microsoft 365', 'Hardware Upgrades', 'LAN & Cabling', 'Asset Tracking', 'Azure Basics'].map(area => (
                  <li key={area} className="rounded-full border border-paper/15 bg-paper/[0.06] px-3 py-1 text-xs font-medium text-paper/90">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/technical-skills" viewTransition className="mt-7 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-acid px-5 text-sm font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-paper">
              View technical skills <Arrow className="size-4" />
            </Link>
          </aside>

          <ol className="space-y-5">
            {experiences.map(({ title, company, location, dates, contributions }, index) => (
              <li key={title} className="rounded-3xl border border-ink/15 bg-[#fffcf4] p-6 shadow-[0_2px_10px_rgba(20,21,18,0.04)] transition-all duration-500 ease-out hover:-translate-y-1 hover:border-ink/35 hover:shadow-[0_18px_36px_-12px_rgba(20,21,18,0.14)] sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block rounded-full bg-ink px-3 py-1 font-mono text-xs font-bold text-acid">0{index + 1}</span>
                      <span className="inline-block rounded-full border border-ink/20 bg-paper px-3 py-1 font-mono text-xs font-medium text-ink/75">{dates}</span>
                    </div>
                    <h2 className="mt-3.5 text-2xl font-bold sm:text-3xl">{title}</h2>
                    <p className="mt-1 text-base font-medium text-ink/75">{company} · {location}</p>
                  </div>
                </div>
                <h3 className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-ink/60">Key Responsibilities</h3>
                <ul className="mt-3.5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {contributions.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-ink/12 bg-paper/70 p-4 text-sm leading-relaxed transition-all duration-300 hover:-translate-y-0.5 hover:border-ink/30 hover:bg-paper"
                    >
                      <span className="font-mono text-[0.7rem] font-bold text-ink/45">{String(itemIndex + 1).padStart(2, '0')}</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      )
  }
}

function ProfilePage({ section, next }: { section: ProfileSection; next: ProfileSection }) {
  const { id, number, label, preview, tone } = section
  const isDark = tone.includes('bg-ink')
  return (
    <div className="flex min-h-[calc(100svh-84px)] flex-col bg-ink text-paper">
      <main className={`${gutter} ${tone} flex-1 py-8 sm:py-12`} aria-labelledby="profile-title">
        <Link to={`/#${id}`} viewTransition className={`${meta} inline-flex min-h-10 items-center gap-2 rounded-full border px-4 transition-all duration-300 hover:-translate-y-0.5 ${isDark ? 'border-paper/20 hover:border-acid hover:text-acid' : 'border-ink/20 hover:border-ink hover:bg-ink hover:text-paper'}`}>
          <Arrow className="size-3.5 -rotate-90" /> Back to overview
        </Link>
        <div className={`mt-6 border-b pb-6 sm:pb-8 ${isDark ? 'border-paper/15' : 'border-ink/15'}`}>
          <p className={`${meta} ${isDark ? 'text-acid' : 'text-ink/60'}`}>{number} / Portfolio</p>
          <h1 id="profile-title" tabIndex={-1} className="mt-2 font-display text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.92] font-extrabold uppercase">{label}</h1>
          <p className={`mt-3 max-w-2xl text-base leading-relaxed sm:text-lg ${isDark ? 'text-paper/75' : 'text-ink/75'}`}>{preview}</p>
        </div>
        <div className="mt-7 sm:mt-9"><ProfileContent id={id} /></div>
      </main>
      <footer className={`${gutter} flex min-h-20 flex-wrap items-center justify-between gap-4 border-t border-paper/15 bg-ink py-4 text-paper`}>
        <Link to="/" viewTransition className={`${meta} inline-flex min-h-10 items-center rounded-full border border-paper/20 px-4 transition-all duration-300 hover:border-acid hover:text-acid`}>Home</Link>
        <Link to={`/${next.id}`} viewTransition className={`${meta} group inline-flex min-h-10 items-center gap-2.5 rounded-full bg-acid px-5 font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-paper`}>
          Next: {next.label} <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </footer>
    </div>
  )
}

function ProjectsPage() {
  return (
    <div className="flex min-h-[calc(100svh-84px)] flex-col bg-ink text-paper">
      <main className={`${gutter} flex-1 bg-paper py-8 text-ink sm:py-12`} aria-labelledby="projects-title">
        <Link to="/#projects" viewTransition className={`${meta} inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/20 px-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-paper`}>
          <Arrow className="size-3.5 -rotate-90" /> Back to featured
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-5 border-b border-ink/15 pb-6 sm:pb-8">
          <div>
            <p className={`${meta} text-ink/60`}>01 / Portfolio</p>
            <h1 id="projects-title" tabIndex={-1} className="mt-2 font-display text-[clamp(2.75rem,6.5vw,5.25rem)] leading-[0.92] font-extrabold uppercase">All projects</h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/75 sm:text-lg">Explore the apps I’ve helped build and the technologies behind them.</p>
          </div>
          <span className={`${meta} rounded-full border border-ink/20 bg-acid px-4 py-2 font-bold`}>{projects.length} {projects.length === 1 ? 'project' : 'projects'}</span>
        </div>
        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} heading="h2" />)}
        </div>
      </main>
      <footer className={`${gutter} flex min-h-20 flex-wrap items-center justify-between gap-4 border-t border-paper/15 bg-ink py-4 text-paper`}>
        <Link to="/" viewTransition className={`${meta} inline-flex min-h-10 items-center rounded-full border border-paper/20 px-4 transition-all duration-300 hover:border-acid hover:text-acid`}>Home</Link>
        <Link to="/#contact" viewTransition className={`${meta} inline-flex min-h-10 items-center gap-2.5 rounded-full bg-acid px-5 font-bold text-ink transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-paper`}>Get in touch <Arrow className="size-4" /></Link>
      </footer>
    </div>
  )
}

function NotFound() {
  return (
    <div className="min-h-[calc(100svh-84px)] bg-ink text-paper">
      <main className={`${gutter} py-20`}>
        <h1 tabIndex={-1} className="font-display text-6xl font-extrabold uppercase">Page not found</h1>
        <Link to="/" viewTransition className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-acid px-6 font-bold text-ink transition-all duration-500 hover:-translate-y-0.5 hover:bg-paper">Return home <Arrow /></Link>
      </main>
    </div>
  )
}

function Root() {
  const { pathname, hash } = useLocation()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const pageLabel = pathname === '/projects' ? 'Projects' : profileSections.find(({ id }) => `/${id}` === pathname)?.label
    document.title = pathname === '/' ? `${profile.name} — Software Engineer` : `${pageLabel ?? 'Page not found'} — ${profile.name}`
    if (previousPath.current !== pathname) {
      const target = (hash && document.getElementById(hash.slice(1))) || document.querySelector('main h1')
      if (target instanceof HTMLElement) target.focus({ preventScroll: true })
      previousPath.current = pathname
    }
  }, [pathname, hash])

  return (
    <div className="min-h-svh overflow-x-hidden bg-ink text-paper">
      <Header />
      <Outlet />
      <ScrollRestoration />
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'projects', Component: ProjectsPage },
      ...profileSections.map((section, index) => ({
        path: section.id,
        element: <ProfilePage section={section} next={profileSections[(index + 1) % profileSections.length]} />,
      })),
      { path: '*', Component: NotFound },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
