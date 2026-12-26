import type { AboutTimelineEntry } from '../types/about.types'
import { AboutSectionHeading } from './AboutSectionHeading'

export function AboutTimeline({ title, entries }: { title: string; entries: AboutTimelineEntry[] }) {
  return (
    <section className="mt-6 md:mt-10">
      <AboutSectionHeading icon="events" title={title} />
      <ol className="mt-4 space-y-5 border-l-2 border-slate-200 pl-5">
        {entries.map((item) => (
          <li key={item.title} className="relative">
            <span
              className="absolute -left-[1.6rem] top-1.5 flex h-3 w-3 rounded-full bg-primary ring-4 ring-white"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-white">{item.year}</span>
              <h3 className="text-base font-bold text-navy">{item.title}</h3>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
