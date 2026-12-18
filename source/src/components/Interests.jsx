import { Film, ImagePlus, Plane, Trophy } from 'lucide-react'
import { interests } from '../content/profile.js'
import { Heading, Reveal, wrap } from './ui.jsx'

const icons = { plane: Plane, trophy: Trophy, film: Film }

export default function Interests() {
  return (
    <section id="interests" className={`${wrap} py-24 lg:py-32`}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <Heading className="lg:col-span-5">Outside engineering</Heading>
        <p className="max-w-[56ch] text-[1.06rem] text-muted lg:col-span-6 lg:col-start-7">Away from engineering, I travel, play sports and watch films.</p>
      </div>
      <Reveal as="ul" className="mt-12 grid gap-6 md:grid-cols-[1.5fr_1fr_1fr]">
        {interests.map((it) => {
          const Icon = icons[it.icon]
          return (
            <li key={it.title}>
              {it.image
                ? <img src={it.image} alt={it.photoHint} loading="lazy" className="h-64 w-full rounded-lg object-cover md:h-80" />
                : <div className="grid h-48 place-items-center rounded-lg border border-dashed border-dash bg-panel text-muted md:h-80"><span className="flex flex-col items-center gap-3 text-sm"><ImagePlus size={26} strokeWidth={1.4} aria-hidden="true" />{it.photoHint}</span></div>}
              <h3 className="mt-5 flex items-center gap-3 text-2xl"><Icon size={21} strokeWidth={1.5} aria-hidden="true" className="text-accent" />{it.title}</h3>
              <div className="mt-2.5 text-muted">{it.text}</div>
            </li>
          )
        })}
      </Reveal>
    </section>
  )
}
