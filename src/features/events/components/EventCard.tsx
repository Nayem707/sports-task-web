import { Link } from 'react-router-dom'
import { paths } from '../../../app/router/paths'
import { useLocale } from '../../../i18n/hooks/useLocale'
import type { EventSummary } from '../../../entities/event/types'
import { formatDateRange } from '../../../shared/lib/dates'
import { formatBdt } from '../../../shared/lib/money'
import { Badge, Card } from '../../../shared/ui/Feedback'
import { ButtonLink } from '../../../shared/ui/Button'
import { Icon, IconBadge, type IconName } from '../../../shared/ui/Icon'

export function EventCard({ event }: { event: EventSummary }) {
  const { locale, localize, t } = useLocale(['events', 'common'])
  const tone = event.status === 'running' ? 'success' : event.status === 'upcoming' ? 'warning' : 'navy'
  const statusLabel =
    event.status === 'running'
      ? t('status.running', { ns: 'common' })
      : event.status === 'upcoming'
        ? t('status.upcoming', { ns: 'common' })
        : t('status.closed', { ns: 'common' })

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
        {t('card.fee')}: {formatBdt(event.feePerSport, locale)}
        {event.feePerSport > 0 ? t('card.perSport') : ''}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <ButtonLink to={paths.event(event.id)} variant="ghost">
          {t('card.details')}
        </ButtonLink>
        {event.status === 'running' ? (
          <ButtonLink to={paths.apply(event.id)}>{t('nav.apply', { ns: 'common' })}</ButtonLink>
        ) : null}
      </div>
    </Card>
  )
}
