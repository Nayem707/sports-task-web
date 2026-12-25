import { useLocale } from '@/i18n/hooks/useLocale'
import type { EventDetails } from '@/shared/types/event.types'
import { Icon } from '@/shared/ui/Icon'

export function EventEligibility({ item }: { item: EventDetails }) {
  const { localize, t } = useLocale(['events', 'common'])

  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
        <Icon name="check" className="h-5 w-5 text-primary" />
        {t('details.eligibility')}
      </h2>
      <ul className="mt-3 space-y-2">
        {item.eligibility.map((rule) => (
          <li key={rule.en} className="flex items-start gap-2">
            <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-primary" />
            {localize(rule)}
          </li>
        ))}
      </ul>
    </section>
  )
}
