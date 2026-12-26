import { Icon } from '@/shared/ui/Icon'
import type { AboutStat } from '../types/about.types'

export function AboutStats({ label, stats }: { label: string; stats: AboutStat[] }) {
  return (
    <section aria-label={label} className="mt-6 md:mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
          <Icon name={s.icon} className="mx-auto h-6 w-6 text-primary" />
          <div className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">{s.value}</div>
          <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</div>
        </div>
      ))}
    </section>
  )
}
