import { about } from '../content/profile.js'
import { Heading, Reveal, textLink, wrap } from './ui.jsx'

export default function About({ openProject }) {
  return (
    <section id="about" className={`${wrap} py-24 lg:py-36`}>
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Heading className="max-w-[18ch]">{about.lead}</Heading>
        </div>
        <div className="space-y-5 text-[1.06rem] leading-[1.75] text-muted lg:col-span-5 lg:col-start-7 lg:pt-2">
          {about.paragraphs.map((p) => <p key={p}>{p}</p>)}
        </div>
      </Reveal>
      <Reveal as="dl" className="mt-16 grid border-t border-line sm:grid-cols-3 lg:mt-24">
        {about.now.map((n, i) => (
          <div key={n.label} className={`border-line py-6 max-sm:border-b sm:py-8 sm:pr-8 ${i ? 'sm:border-l sm:pl-8' : ''}`}>
            <dt className="serif text-2xl">{n.label}</dt>
            <dd className="mt-2 text-muted">
              {n.text}
              {n.project && <button type="button" onClick={() => openProject(n.project)} className={`mt-2 block min-h-8 ${textLink}`}>View this project</button>}
            </dd>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
