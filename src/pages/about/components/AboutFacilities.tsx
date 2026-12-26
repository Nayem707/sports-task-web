import { Icon } from '@/shared/ui/Icon'
import { AboutSectionHeading } from './AboutSectionHeading'

export function AboutFacilities({ title, facilities }: { title: string; facilities: string[] }) {
  return (
    <section className="mt-6 md:mt-10">
      <AboutSectionHeading icon="location" title={title} />
      <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility) => (
          <li
            key={facility}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
          >
            <Icon name="check" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {facility}
          </li>
        ))}
      </ul>
    </section>
  )
}
