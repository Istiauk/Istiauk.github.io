import { useState } from 'react'
import { ArrowUpRight, Check, Copy, FileText, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin, FaResearchgate } from 'react-icons/fa'
import { SiGooglescholar } from 'react-icons/si'
import { profile } from '../content/profile.js'
import { Heading, Reveal, primary, secondary, wrap } from './ui.jsx'

const logos = { linkedin: FaLinkedin, github: FaGithub, scholar: SiGooglescholar, researchgate: FaResearchgate }

export default function Contact() {
  const [state, setState] = useState('idle')
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setState('copied') } catch { setState('failed') }
    setTimeout(() => setState('idle'), 2500)
  }
  return (
    <footer id="contact" className="ambient-end border-t border-line">
      <Reveal className={`${wrap} grid gap-14 py-24 lg:grid-cols-12 lg:gap-8 lg:py-36`}>
        <div className="lg:col-span-8">
          <Heading className="max-w-[22ch]">I’m ready to learn fast and add value from day one. Let’s talk about internships, engineering roles or projects.</Heading>
          <a href={`mailto:${profile.email}`} className="mt-10 inline-block text-[clamp(1.15rem,2.8vw,1.9rem)] underline decoration-accent decoration-1 underline-offset-8 [overflow-wrap:anywhere] hover:text-accent">{profile.email}</a>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="button" onClick={copy} className={primary}>{state === 'copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}<span aria-live="polite">{state === 'copied' ? 'Email copied' : state === 'failed' ? 'Select the email above' : 'Copy email'}</span></button>
            <a href={profile.cvFile} target="_blank" rel="noreferrer" className={secondary}><FileText size={18} aria-hidden="true" />View CV</a>
          </div>
        </div>
        <div className="lg:col-span-3 lg:col-start-10">
          <ul className="border-t border-line">
            {profile.links.map((l) => {
              const Logo = logos[l.icon]
              return (
                <li key={l.label} className="border-b border-line">
                  <a href={l.href} target="_blank" rel="noreferrer" className="flex min-h-14 items-center gap-3.5 transition-colors hover:text-accent">
                    <Logo size={20} aria-hidden="true" className="shrink-0" /><span className="flex-1">{l.label}</span><ArrowUpRight size={18} aria-hidden="true" className="text-muted" />
                  </a>
                </li>
              )
            })}
          </ul>
          <p className="mt-6 flex items-center gap-2.5 text-muted"><MapPin size={18} strokeWidth={1.6} aria-hidden="true" />{profile.location}</p>
        </div>
      </Reveal>
      <div className="border-t border-line"><div className={`${wrap} flex flex-wrap justify-between gap-x-8 py-4 text-sm text-muted`}><p className="py-2">© 2026 Md Istiauk Hossain Rifat</p><a href="#top" className="py-2 hover:text-ink">Back to top</a></div></div>
    </footer>
  )
}
