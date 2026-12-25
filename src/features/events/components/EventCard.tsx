import { Link } from 'react-router-dom'
import { paths } from '../../../app/router/paths'
import { useLocale } from '../../../app/providers/LocaleProvider'
import type { EventSummary } from '../../../entities/event/types'
import { formatDateRange } from '../../../shared/lib/dates'
import { formatBdt } from '../../../shared/lib/money'
import { Badge, Card } from '../../../shared/ui/Feedback'
import { ButtonLink } from '../../../shared/ui/Button'
import { Icon, IconBadge, type IconName } from '../../../shared/ui/Icon'

export function EventCard({ event }: { event: EventSummary }) {
  const { locale, localize, tx } = useLocale()
  const tone = event.status === 'running' ? 'success' : event.status === 'upcoming' ? 'warning' : 'navy'
  const statusLabel =
    event.status === 'running'
      ? tx('statusRunning')
      : event.status === 'upcoming'
        ? tx('statusUpcoming')
        : tx('statusClosed')

  const categoryIcon: Record<EventSummary['category'], IconName> = {
    admission: 'apply',
    course: 'events',
    camp: 'sport',
    academic: 'copy',
  }

  return (
    <Card>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <IconBadge name={categoryIcon[event.category]} />
          <h2 className="text-xl font-bold text-navy">
            <Link to={paths.event(event.id)} className="no-underline hover:underline">
              {localize(event.title)}
            </Link>
          </h2>
        </div>
        <Badge tone={tone}>{statusLabel}</Badge>
      </div>
      <p className="mt-2 flex items-center gap-2 text-sm text-muted">
        <Icon name="events" className="h-4 w-4" />
        {formatDateRange(event.startDate, event.endDate, locale)}
      </p>
      <p className="mt-1 text-sm">
        {locale === 'bn' ? 'ফি' : 'Fee'}: {formatBdt(event.feePerSport, locale)}
        {event.feePerSport > 0 ? (locale === 'bn' ? ' / খেলা' : ' / sport') : ''}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <ButtonLink to={paths.event(event.id)} variant="ghost">
          {locale === 'bn' ? 'বিস্তারিত' : 'Details'}
        </ButtonLink>
        {event.status === 'running' ? (
          <ButtonLink to={paths.apply(event.id)}>{tx('apply')}</ButtonLink>
        ) : null}
      </div>
    </Card>
  )
}
