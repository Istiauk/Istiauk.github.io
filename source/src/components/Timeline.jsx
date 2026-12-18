import { Heading, Reveal, ToAdd, wrap } from './ui.jsx'

// Shared by Education and Work Experience so both look the same.
export default function Timeline({ id, heading, items, tone = '' }) {
  return (
    <section id={id} className={tone}>
      <div className={`${wrap} grid gap-12 py-24 lg:grid-cols-12 lg:gap-8 lg:py-32`}>
        <Heading className="lg:col-span-3">{heading}</Heading>
        <ol className="relative border-l border-line lg:col-span-9">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} className={`relative grid gap-x-8 gap-y-2 pl-7 sm:pl-10 md:grid-cols-[11rem_minmax(0,1fr)] ${i ? 'pt-14' : ''}`}>
              <span aria-hidden="true" className={`absolute -left-[6px] size-[11px] rounded-full border-2 ${i ? 'mt-[4.15rem]' : 'mt-2.5'} ${i === 0 ? 'border-accent bg-accent' : 'border-edge bg-base'}`} />
              <div className="pt-1 text-muted">
                {item.current && <p>Current position</p>}
                {item.when ? <p>{item.when}</p> : <p className="mt-1.5"><ToAdd>{item.whenHint}</ToAdd></p>}
              </div>
              <div>
                <h3 className="text-[1.65rem] leading-tight">{item.title}</h3>
                <p className="mt-1.5 text-soft">{item.place}</p>
                {item.text && <p className="mt-4 max-w-[62ch] whitespace-pre-line text-muted">{item.text}</p>}
                {item.list && (
                  <div className="mt-5">
                    <p className="font-medium">{item.listTitle}</p>
                    <ul className="mt-2 grid gap-x-8 gap-y-1.5 text-muted sm:grid-cols-2">{item.list.map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                )}
                {item.points && <ul className="mt-4 max-w-[64ch] space-y-2 text-muted">{item.points.map((p) => <li key={p} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-accent">{p}</li>)}</ul>}
                {item.pointsHint && !item.points && <p className="mt-4"><ToAdd>{item.pointsHint}</ToAdd></p>}
                {item.note && <p className="mt-4 text-sm text-muted">{item.note}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
