import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { categories, projects } from '../content/projects.js'
import { Heading, keepTerms, wrap } from './ui.jsx'

function Card({ p, large, onOpen }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-edge2">
      <div className="aspect-[8/5] overflow-hidden border-b border-line bg-well">
        <img src={p.image} alt={p.alt} loading="lazy" className={`size-full ${p.fit === 'contain' ? 'object-contain p-3' : 'object-cover'}`} />
      </div>
      <div className={`flex flex-1 flex-col ${large ? 'p-6 sm:p-8' : 'p-6'}`}>
        <p className="text-sm text-muted">{p.domain}</p>
        <h3 className={`mt-2 leading-[1.15] ${large ? 'text-[clamp(1.6rem,2.5vw,2.1rem)]' : 'text-[1.45rem]'}`}>{keepTerms(p.title)}</h3>
        <p className="mt-3 text-muted">{p.summary}</p>
        <p className="mt-4 text-sm leading-relaxed text-soft"><span className="sr-only">Tools: </span>{p.tools.join(', ')}</p>
        <div className="mt-auto pt-5">
          <button type="button" onClick={() => onOpen(p.id)} className="inline-flex min-h-11 items-center gap-1.5 font-medium text-accent after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-accent focus-visible:after:-outline-offset-2">
            View project<ArrowUpRight size={17} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            <span className="sr-only">: {p.title}</span>
          </button>
        </div>
      </div>
    </article>
  )
}

export default function Projects({ openProject }) {
  const [filter, setFilter] = useState('all')
  const shown = filter === 'all' ? projects : projects.filter((p) => p.categories.includes(filter))
  const options = [{ id: 'all', label: 'All projects' }, ...categories]
  const isLarge = (p) => (filter === 'all' ? p.featured : shown.length < 3)
  return (
    <section id="projects" className="border-y border-line bg-band">
      <div className={`${wrap} py-24 lg:py-32`}>
        <Heading>Projects</Heading>
        <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2.5">
          {options.map((o) => (
            <button key={o.id} type="button" aria-pressed={filter === o.id} onClick={() => setFilter(o.id)}
              className={`min-h-11 rounded-md border px-4 text-left text-[0.94rem] transition-colors ${filter === o.id ? 'border-accent bg-accent/15 text-ink' : 'border-line text-muted hover:border-edge2 hover:text-ink'}`}>{o.label}</button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} projects shown</p>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {shown.map((p) => (
            <li key={p.id} className={isLarge(p) ? 'lg:col-span-3' : 'lg:col-span-2'}><Card p={p} large={isLarge(p)} onOpen={openProject} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
