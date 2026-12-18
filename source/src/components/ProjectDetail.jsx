import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { projects } from '../content/projects.js'
import { keepTerms, secondary } from './ui.jsx'

const Block = ({ title, children }) => (
  <section className="grid gap-3 border-t border-line py-8 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
    <h3 className="text-2xl leading-tight">{title}</h3>
    <div className="max-w-[66ch] text-soft">{children}</div>
  </section>
)

export default function ProjectDetail({ id, onClose, onChange }) {
  const ref = useRef(null)
  const index = projects.findIndex((p) => p.id === id)
  const p = projects[index]

  useEffect(() => {
    const d = ref.current
    if (p && !d.open) d.showModal()
    if (!p && d.open) d.close()
    document.documentElement.style.overflow = p ? 'hidden' : ''
    if (p) d.scrollTop = 0
  }, [p])

  const step = (n) => projects[(index + n + projects.length) % projects.length]
  return (
    <dialog ref={ref} aria-labelledby="detail-title" onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-[940px] overflow-y-auto overscroll-contain border-l border-line bg-base text-ink">
      {p && (
        <div>
          <div className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-line bg-base px-5 sm:px-10">
            <p className="text-muted">Project {index + 1} of {projects.length}</p>
            <button type="button" autoFocus onClick={() => ref.current.close()} className="-mr-2 inline-flex min-h-11 items-center gap-2 rounded-md px-2 hover:text-accent">Close<X size={20} aria-hidden="true" /></button>
          </div>
          <div className="px-5 pb-10 pt-10 sm:px-10">
            <p className="text-muted">{p.domain}</p>
            <h2 id="detail-title" className="mt-2 text-[clamp(2rem,4.6vw,3.1rem)] leading-[1.06] tracking-[-0.015em]">{keepTerms(p.title)}</h2>
            <p className="mt-5 text-muted">{p.role}<br />{p.when}</p>
            <dl className={`mt-9 grid gap-x-8 gap-y-6 ${p.metrics.length > 2 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {p.metrics.map((m) => (
                <div key={m.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1.5 text-sm leading-normal text-muted">{m.label}</dt>
                  <dd className="font-mono text-[1.6rem] leading-tight">{m.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <Block title="Problem"><p>{p.problem}</p></Block>
              <Block title="Methodology"><ol className="list-decimal space-y-2.5 pl-5 marker:text-accent">{p.methodology.map((m) => <li key={m} className="pl-1.5">{m}</li>)}</ol></Block>
              <Block title="Implementation"><p>{p.implementation}</p></Block>
              <Block title="Results"><ul className="space-y-2.5">{p.results.map((r) => <li key={r}>{r}</li>)}</ul></Block>
              <Block title="Technologies"><p>{p.tools.join(', ')}</p></Block>
            </div>
            <section className="border-t border-line py-8">
              <h3 className="text-2xl">Diagrams and figures</h3>
              <div className="mt-6 space-y-9">
                {p.figures.map((f) => (
                  <figure key={f.src}>
                    <div className={`overflow-hidden rounded-lg border border-line ${f.dark ? 'bg-well' : 'bg-white p-3 sm:p-5'}`}>
                      <img src={f.src} alt={f.caption} loading="lazy" className="mx-auto max-h-[70vh] w-auto max-w-full" />
                    </div>
                    <figcaption className="mt-3 text-sm text-muted">{f.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
            <section className="border-t border-line py-8">
              <h3 className="text-2xl">Links</h3>
              {p.linksNote && <p className="mt-3 text-muted">{p.linksNote}</p>}
              <div className="mt-4 flex flex-wrap gap-3">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className={secondary}>{l.label}<ArrowUpRight size={17} aria-hidden="true" /></a>)}</div>
            </section>
            <nav aria-label="Other projects" className="grid gap-x-8 border-t border-line pt-6 sm:grid-cols-2">
              <button type="button" onClick={() => onChange(step(-1).id)} className="flex items-start gap-3 py-3 text-left text-muted hover:text-ink"><ArrowLeft size={18} aria-hidden="true" className="mt-1 shrink-0" /><span><span className="sr-only">Previous project: </span>{step(-1).title}</span></button>
              <button type="button" onClick={() => onChange(step(1).id)} className="flex items-start gap-3 py-3 text-left text-muted hover:text-ink sm:justify-end sm:text-right"><span><span className="sr-only">Next project: </span>{step(1).title}</span><ArrowRight size={18} aria-hidden="true" className="mt-1 shrink-0 max-sm:order-first" /></button>
            </nav>
          </div>
        </div>
      )}
    </dialog>
  )
}
