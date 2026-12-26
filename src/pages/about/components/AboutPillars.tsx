import { Icon } from '@/shared/ui/Icon'
import type { AboutPillar } from '../types/about.types'
import { AboutSectionHeading } from './AboutSectionHeading'

export function AboutPillars({ title, pillars }: { title: string; pillars: AboutPillar[] }) {
  return (
    <section className="mt-6 md:mt-10">
      <AboutSectionHeading icon="about" title={title} />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {pillars.map((p) => (
          <article
            key={p.title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon name={p.icon} className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-3 text-lg font-bold text-navy">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
