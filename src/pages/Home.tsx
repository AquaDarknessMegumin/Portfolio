import Curtain from '../components/Curtain'
import About from '../sections/About'
import Certificates from '../sections/Certificates'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Hero from '../sections/Hero'
import Stack from '../sections/Stack'
import Work from '../sections/Work'

const sky = 'var(--color-sky)'
const tide = 'var(--color-tide)'
const canopy = 'var(--color-canopy)'
const flame = 'var(--color-flame)'
const bark = 'var(--color-bark)'
const sun = 'var(--color-sun)'

/** One leaf's year: canopy, turning, falling, ground. */
export default function Home({ delay }: { delay: number }) {
  return (
    <main>
      <Hero delay={delay} />
      <Curtain from={tide} to={canopy} fromText={canopy} toText={sky} before="Cebu has no autumn." after="The talisay sheds its leaves anyway." />
      <About />
      <Curtain from={canopy} to={flame} fromText={sky} toText={bark} before="First they turn." after="Then they let go." side={-1} />
      <Work />
      <Stack />
      <Experience />
      <Certificates />
      <Curtain from={bark} to={sun} fromText={sky} toText={bark} before="Every leaf lands." after="Then new ones grow." />
      <Contact />
    </main>
  )
}
