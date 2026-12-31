import { useCallback, useEffect, useRef, useState } from 'react'
import { createBrowserRouter, createMemoryRouter, Navigate, Outlet, RouterProvider, ScrollRestoration, useLocation, useParams } from 'react-router'
import Header from './components/Header'
import Preloader, { INTRO_SECONDS, shouldIntroduce } from './components/Preloader'
import { TransitionProvider } from './components/Transition'
import Leaves from './leaves/Leaves'
import { reducedMotion, ScrollTrigger, scrollToSection, startSmoothScroll } from './lib/motion'
import CaseStudy from './pages/CaseStudy'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import { profile, projects } from './resume'

/** The old site had a page per section. Those addresses still work and open the matching section. */
const movedPages = { projects: 'work', about: 'about', certificates: 'certificates', 'technical-skills': 'stack', experiences: 'experience' }

const introduce = !reducedMotion && shouldIntroduce()
const delay = introduce ? INTRO_SECONDS : 0.15

function Root() {
  const { pathname, hash } = useLocation()
  const [intro, setIntro] = useState(introduce)
  const endIntro = useCallback(() => setIntro(false), [])
  const firstPath = useRef(pathname)

  useEffect(startSmoothScroll, [])

  useEffect(() => {
    const project = projects.find(({ slug }) => pathname === `/projects/${slug}`)
    document.title = pathname === '/' ? `${profile.name} — Software Engineer` : `${project?.name ?? 'Page not found'} — ${profile.name}`
    ScrollTrigger.refresh()
    if (hash) scrollToSection(hash.slice(1), true)
    else if (firstPath.current !== pathname) document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true })
    firstPath.current = pathname
  }, [pathname, hash])

  return (
    <TransitionProvider>
      <a href="#main" className="leaf-button fixed! top-3 left-3 z-100 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <Leaves delay={delay} />
      <div id="main" tabIndex={-1} className="outline-none"><Outlet /></div>
      {/* The first entry of every visit has the key "default", so the address has to be part of what is remembered. */}
      <ScrollRestoration getKey={location => `${location.pathname}${location.hash}${location.key}`} />
      {intro && <Preloader onDone={endIntro} />}
    </TransitionProvider>
  )
}

function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  return project ? <CaseStudy key={project.slug} project={project} /> : <NotFound />
}

// Inside an embedded preview the address bar is not ours: build with VITE_EMBEDDED=1.
const createRouter = import.meta.env.VITE_EMBEDDED ? createMemoryRouter : createBrowserRouter

const router = createRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, element: <Home delay={delay} /> },
      { path: 'projects/:slug', Component: ProjectPage },
      ...Object.entries(movedPages).map(([path, section]) => ({ path, element: <Navigate to={`/#${section}`} replace /> })),
      { path: '*', Component: NotFound },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
