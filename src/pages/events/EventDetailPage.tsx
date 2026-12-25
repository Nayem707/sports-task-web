import { useParams } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useEventDetails } from './hooks/useEvents'
import type { EventDetails } from '@/shared/types/event.types'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { ButtonLink } from '@/shared/ui/Button'
import { Alert, Badge, ErrorState, PageSkeleton } from '@/shared/ui/Feedback'
import { Icon, IconBadge, type IconName } from '@/shared/ui/Icon'
import { Breadcrumb, PageHeader } from '@/shared/ui/PageHeader'
import { EventCenters } from './components/EventCenters'
import { EventEligibility } from './components/EventEligibility'
import { EventFactCards } from './components/EventFactCards'
import { EventSports } from './components/EventSports'

const categoryIcon: Record<EventDetails['category'], IconName> = {
  admission: 'apply',
  course: 'events',
  camp: 'sport',
  academic: 'copy',
}

export default function EventDetailPage() {
  const { eventId = '' } = useParams()
  const { localize, t } = useLocale(['events', 'common'])
  const event = useEventDetails(eventId)
  useDocumentTitle(`${event.data ? localize(event.data.title) : t('nav.events', { ns: 'common' })} | BKSP`)

  if (event.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (event.status === 'error' || !event.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={event.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={event.reload}
        />
      </div>
    )
  }

  const item = event.data
  return (
    <div className="container-page py-10">
      <Breadcrumb
        items={[
          { label: t('nav.home', { ns: 'common' }), to: paths.home },
          { label: t('nav.events', { ns: 'common' }), to: paths.events },
          { label: localize(item.title) },
        ]}
      />
      <PageHeader
        icon={<IconBadge name={categoryIcon[item.category]} />}
        title={localize(item.title)}
        lead={localize(item.summary)}
        actions={
          item.canApply ? (
            <ButtonLink to={paths.apply(item.id)} size="lg">
              <Icon name="apply" />
              {t('nav.apply', { ns: 'common' })}
            </ButtonLink>
          ) : (
            <Badge>{t('status.closed', { ns: 'common' })}</Badge>
          )
        }
      />
      <EventFactCards item={item} />
      <EventEligibility item={item} />
      <EventSports item={item} />
      <EventCenters item={item} />
      {!item.canApply ? (
        <div className="mt-8">
          <Alert tone="warning">{t('details.closed')}</Alert>
        </div>
      ) : null}
    </div>
  )
}
