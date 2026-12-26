import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useEventList } from '@/pages/events'
import { formatDateRange } from '@/shared/lib/formatDate'
import { Badge, EmptyState, ErrorState, Skeleton } from '@/shared/ui/Feedback'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

export function HomeEvents() {
  const { locale, localize, t } = useLocale()
  const events = useEventList({})
  const items = (events.data?.items ?? []).filter((event) => event.status === 'running' || event.status === 'upcoming')

  return (
    <HomeSection
      id="events"
      title={t('home.eventsTitle')}
      icon="events"
      tone="tint"
      action={
        <ButtonLink to={paths.events} variant="secondary">
          {t('home.viewEvents')}
          <Icon name="arrowRight" className="h-4 w-4" />
        </ButtonLink>
      }
    >
      {events.status === 'loading' ? (
        <div role="status" aria-label={t('status.loading')} className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
          <Skeleton className="h-44" />
        </div>
      ) : null}
      {events.status === 'error' ? (
        <ErrorState
          title={t('feedback.errorTitle')}
          body={events.error?.message ?? t('feedback.errorBody')}
          retryLabel={t('actions.retry')}
          onRetry={events.reload}
        />
      ) : null}
      {events.status === 'success' && items.length === 0 ? (
        <EmptyState title={t('feedback.emptyTitle')} body={t('feedback.emptyBody')} />
      ) : null}
      {items.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((event) => {
            const statusLabel = event.status === 'running' ? t('status.running') : t('status.upcoming')
            return (
              <li key={event.id} className="flex h-full flex-col rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold text-navy">
                    <Link to={paths.event(event.id)} className="no-underline hover:underline">
                      {localize(event.title)}
                    </Link>
                  </h3>
                  <Badge tone={event.status === 'running' ? 'success' : 'warning'}>{statusLabel}</Badge>
                </div>
                <p className="mt-2 flex items-center gap-2 text-sm text-muted">
                  <Icon name="calendar" className="h-4 w-4" />
                  {formatDateRange(event.startDate, event.endDate, locale)}
                </p>
                <p className="mt-3 flex-1 text-sm">{localize(event.summary)}</p>
                <ButtonLink to={paths.event(event.id)} variant="ghost" className="mt-4 self-start">
                  {t('home.viewDetails')}
                  <Icon name="chevronRight" className="h-4 w-4" />
                </ButtonLink>
              </li>
            )
          })}
        </ul>
      ) : null}
    </HomeSection>
  )
}
