import { useParams } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { useEventDetails } from '../features/events/hooks/useEvents'
import type { EventDetails } from '../entities/event/types'
import { sportIcon } from '../shared/config/sportIcons'
import { formatDate, formatDateRange } from '../shared/lib/dates'
import { formatBdt } from '../shared/lib/money'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { ButtonLink } from '../shared/ui/Button'
import { Alert, Badge, Card, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { Icon, IconBadge, type IconName } from '../shared/ui/Icon'
import { Breadcrumb, PageHeader } from '../shared/ui/PageHeader'

const categoryIcon: Record<EventDetails['category'], IconName> = {
  admission: 'apply',
  course: 'events',
  camp: 'sport',
  academic: 'copy',
}

export default function EventDetailsPage() {
  const { eventId = '' } = useParams()
  const { locale, localize, t } = useLocale(['events', 'common'])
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
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <Icon name="events" className="h-5 w-5 text-primary" />
            {t('details.schedule')}
          </h2>
          <p className="mt-2 flex items-center gap-2">
            <Icon name="events" className="h-4 w-4 text-muted" />
            {formatDateRange(item.startDate, item.endDate, locale)}
          </p>
          {item.enrollmentStart && item.enrollmentEnd ? (
            <p className="mt-2 flex items-center gap-2 text-sm text-muted">
              <Icon name="apply" className="h-4 w-4" />
              {t('details.enrollment')}: {formatDate(item.enrollmentStart, locale)} – {formatDate(item.enrollmentEnd, locale)}
            </p>
          ) : null}
        </Card>
        <Card>
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <Icon name="pay" className="h-5 w-5 text-primary" />
            {t('details.fee')}
          </h2>
          <p className="mt-2 text-2xl font-bold">{formatBdt(item.feePerSport, locale)}</p>
        </Card>
        <Card>
          <h2 className="flex items-center gap-2 font-bold text-navy">
            <Icon name="copy" className="h-5 w-5 text-primary" />
            {t('details.circular')}
          </h2>
          {item.circularUrl ? (
            <a className="mt-2 inline-flex items-center gap-1 underline" href={item.circularUrl} download>
              <Icon name="download" className="h-4 w-4" />
              {t('actions.download', { ns: 'common' })}
            </a>
          ) : (
            <p className="mt-2 text-muted">{t('details.notAttached')}</p>
          )}
        </Card>
      </div>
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
      {item.sports.length > 0 ? (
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
      ) : null}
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
      {!item.canApply ? (
        <div className="mt-8">
          <Alert tone="warning">{t('details.closed')}</Alert>
        </div>
      ) : null}
    </div>
  )
}
