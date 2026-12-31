import { LeafLink } from '../components/Transition'
import { paint } from '../lib/palette'

export default function NotFound() {
  return (
    <main data-leaves="open" data-bg="var(--color-sky)" data-fg="var(--color-canopy)" style={paint('var(--color-sky)')} className="field min-h-svh text-canopy">
      <div className="gutter flex min-h-svh flex-col items-start justify-end pb-[8vh]">
        <h1 tabIndex={-1} className="display text-[clamp(3.6rem,15vw,18rem)]">Page not found</h1>
        <LeafLink to="/" className="leaf-button mt-8">Go to the home page</LeafLink>
      </div>
    </main>
  )
}
