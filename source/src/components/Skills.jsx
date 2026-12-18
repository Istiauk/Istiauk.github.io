import { Brain, CircuitBoard, CodeXml, Cpu, DraftingCompass, RadioTower, Zap } from 'lucide-react'
import { skills } from '../content/profile.js'
import { projects } from '../content/projects.js'
import { Heading, Reveal, wrap } from './ui.jsx'

const icons = { power: Zap, board: CircuitBoard, chip: Cpu, radio: RadioTower, code: CodeXml, brain: Brain, compass: DraftingCompass }
const short = { fault: 'Fault localization', nilm: 'Energy monitoring', classrooms: 'Classroom design', satellite: 'Satellite kit', lines: 'Transmission lines', wind: 'Wind prediction', evm: 'Voting machine', clock: 'Alarm clock chip' }
const list = 'mt-3 text-[0.97rem] text-muted max-sm:flex max-sm:flex-wrap max-sm:gap-x-5 max-sm:gap-y-1 sm:space-y-1'

export default function Skills({ openProject }) {
  return (
    <section id="skills" className={`${wrap} py-24 lg:py-32`}>
      <Heading>Skills</Heading>
      <Reveal as="ul" className="mt-12 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {skills.map((s) => {
          const Icon = icons[s.icon]
          return (
            <li key={s.title} className={`flex flex-col bg-panel p-6 ${s.wide ? 'sm:col-span-2' : ''}`}>
              <Icon size={24} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
              <h3 className="mt-4 text-[1.4rem] leading-[1.15] xl:min-h-[2.3em]">{s.title}</h3>
              <ul className={`${list} mt-4 ${s.wide ? 'sm:columns-2 sm:gap-8' : ''}`}>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <div className="mt-auto pt-6 text-sm">
                <p className="border-t border-line pt-4 text-ink">Used in</p>
                <ul className="mt-1 flex flex-wrap gap-x-4">
                  {s.usedIn.filter((id) => projects.some((p) => p.id === id)).map((id) => (
                    <li key={id}><button type="button" onClick={() => openProject(id)} className="min-h-9 text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent">{short[id] ?? id}</button></li>
                  ))}
                </ul>
              </div>
            </li>
          )
        })}
      </Reveal>
    </section>
  )
}
