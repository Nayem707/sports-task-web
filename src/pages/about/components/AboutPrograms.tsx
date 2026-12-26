import { Icon } from '@/shared/ui/Icon'
import type { AboutProgram } from '../types/about.types'
import { AboutSectionHeading } from './AboutSectionHeading'

export function AboutPrograms({ title, programs }: { title: string; programs: AboutProgram[] }) {
  return (
    <section className="mt-6 md:mt-10">
      <AboutSectionHeading icon="target" title={title} />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {programs.map((p) => (
          <article
            key={p.title}
            className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:shadow-md"
          >
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon name={p.icon} className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-base font-bold text-navy">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
