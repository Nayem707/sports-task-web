import { useLocale } from '@/i18n/hooks/useLocale'
import type { EventDetails } from '@/shared/types/event.types'
import { sportIcon } from '@/shared/config/sportIcons'
import { Icon } from '@/shared/ui/Icon'

export function EventSports({ item }: { item: EventDetails }) {
  const { localize, t } = useLocale(['events', 'common'])

  if (item.sports.length === 0) return null

  return (
    <section className="mt-8">
      <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
        <Icon name="sport" className="h-5 w-5 text-primary" />
        {t('details.sports')}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {item.sports.map((sport) => {
          const SportIcon = sportIcon(sport.id)
          return (
            <li key={sport.id} className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary">
              <SportIcon className="h-4 w-4" aria-hidden="true" />
              {localize(sport.name)}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
