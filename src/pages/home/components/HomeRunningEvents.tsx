import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { EventCard, useEventList } from '@/pages/events'
import { ErrorState, PageSkeleton } from '@/shared/ui/Feedback'

export function HomeRunningEvents() {
  const { t } = useLocale()
  const events = useEventList({ status: 'running' })

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-navy">{t('home.runningEvents')}</h2>
        <Link to={paths.events}>{t('actions.viewAll')}</Link>
      </div>
      {events.status === 'loading' ? <PageSkeleton label={t('status.loading')} /> : null}
      {events.status === 'error' ? (
        <ErrorState title={t('feedback.errorTitle')} body={t('feedback.errorBody')} retryLabel={t('actions.retry')} onRetry={events.reload} />
      ) : null}
      <div className="space-y-3">
        {events.data?.items.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}
