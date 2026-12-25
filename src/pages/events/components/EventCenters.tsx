import { useLocale } from '@/i18n/hooks/useLocale'
import type { EventDetails } from '@/shared/types/event.types'
import { Icon } from '@/shared/ui/Icon'

export function EventCenters({ item }: { item: EventDetails }) {
  const { localize, t } = useLocale(['events', 'common'])

  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
        <Icon name="location" className="h-5 w-5 text-primary" />
        {t('details.centers')}
      </h2>
      <ul className="mt-3 space-y-2">
        {item.centers.map((center) => (
          <li key={center.id} className="flex items-start gap-2">
            <Icon name="location" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {localize(center.name)}
          </li>
        ))}
      </ul>
    </section>
  )
}
