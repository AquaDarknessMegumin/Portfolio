import { useState } from 'react'
import { Arrow } from '../components/Icons'
import Magnetic from '../components/Magnetic'
import SplitHeading from '../components/SplitHeading'
import { paint } from '../lib/palette'
import { profile } from '../resume'

/** Everything that fell on the way down is lying here. Sweep the pile with the pointer. */
export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" data-leaves="ground" data-bg="var(--color-sun)" data-fg="var(--color-bark)" style={paint('var(--color-sun)')} className="field flex min-h-svh flex-col text-bark outline-none">
      <div className="gutter flex flex-1 flex-col pt-[13vh]">
        <SplitHeading id="contact-title" className="text-[clamp(5rem,23vw,29rem)] short:text-[min(20vw,42vh)] leading-[0.8]">Let’s talk.</SplitHeading>
        <div className="mt-[6vh] grid gap-x-10 gap-y-8 lg:grid-cols-12">
          <p className="max-w-[26ch] text-[clamp(1.25rem,1.9vw,1.9rem)] leading-snug font-medium lg:col-span-5">Hiring for a software development role? I’d love to hear what your team is building.</p>
          <div className="lg:col-span-7">
            <a href={`mailto:${profile.email}`} className="vein-link text-[clamp(1.15rem,3vw,3.2rem)] leading-tight font-semibold tracking-tight">{profile.email}</a>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Magnetic>
                <button type="button" onClick={copy} className="leaf-button cursor-pointer [--button-hover:var(--color-flame)] [--button:var(--color-bark)]">
                  <span aria-live="polite">{copied ? 'Email copied' : 'Copy email'}</span>
                </button>
              </Magnetic>
              {profile.links.map(({ label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold"><span className="vein-link">{label}</span> <Arrow /></a>
              ))}
              <a href={profile.resumeUrl} download className="inline-flex min-h-11 items-center gap-1.5 text-lg font-semibold"><span className="vein-link">Résumé</span> <Arrow direction="down" /></a>
            </div>
          </div>
        </div>
        <p className="mt-[7vh]">© {new Date().getFullYear()} {profile.name}</p>
        {/* Room for the pile. */}
        <div className="min-h-[30vh] flex-1" />
      </div>
    </section>
  )
}
