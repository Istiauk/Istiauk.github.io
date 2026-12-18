import { FileText } from 'lucide-react'
import { profile } from '../content/profile.js'
import { primary, secondary, wrap } from './ui.jsx'

export default function Hero() {
  return (
    <section id="top" className="ambient-hero relative overflow-hidden">
      <div className={`${wrap} relative grid grid-cols-1 nav:min-h-[min(100svh,860px)] nav:grid-cols-[55fr_45fr]`}>
        <div className="relative z-10 self-center pt-28 pb-4 nav:pt-24 nav:pb-16">
          <h1 className="text-[clamp(1.4rem,2.3vw,2rem)] leading-tight sm:whitespace-nowrap">{profile.name}</h1>
          <p className="serif mt-5 whitespace-pre-line text-[clamp(2.4rem,4.6vw,4.4rem)] leading-[1.02] tracking-[-0.025em] [text-wrap:balance]">{profile.headline}</p>
          <p className="mt-7 text-[clamp(1.05rem,1.5vw,1.25rem)] leading-normal text-soft">
            {profile.identity.map((line) => <span key={line} className="block">{line}</span>)}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className={primary}>View projects</a>
            <a href={profile.cvFile} target="_blank" rel="noreferrer" className={secondary}><FileText size={18} aria-hidden="true" />View CV</a>
          </div>
        </div>
        <div className="relative min-h-[26rem] nav:min-h-0">
          <img src="img/portrait.webp" width="1122" height="1230" alt="Portrait of Md Istiauk Hossain Rifat"
            className="portrait absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 nav:left-[-9%] nav:h-[min(88%,760px)] nav:translate-x-0" />
        </div>
      </div>
    </section>
  )
}
