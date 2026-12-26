import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useEventDetails } from '@/pages/events'
import { formatDateRange } from '@/shared/lib/formatDate'
import { ButtonLink } from '@/shared/ui/Button'
import { ErrorState, Skeleton } from '@/shared/ui/Feedback'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const ADMISSION_EVENT_ID = 'admission-2027'

export function HomeAdmission() {
  const { locale, localize, t } = useLocale(['common', 'events'])
  const event = useEventDetails(ADMISSION_EVENT_ID)

  return (
    <HomeSection id="admission" title={t('home.admissionTitle')} lead={t('home.admissionLead')} icon="apply">
      {event.status === 'loading' ? (
        <div role="status" aria-label={t('status.loading')} className="space-y-3">
          <Skeleton className="h-24" />
          <Skeleton className="h-40" />
        </div>
      ) : null}
      {event.status === 'error' ? (
        <ErrorState
          title={t('feedback.errorTitle')}
          body={event.error?.message ?? t('feedback.errorBody')}
          retryLabel={t('actions.retry')}
          onRetry={event.reload}
        />
      ) : null}
      {event.data ? (
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
            <h3 className="flex items-center gap-2 text-xl font-bold text-navy">
              <Icon name="apply" className="h-5 w-5 text-primary" />
              {localize(event.data.title)}
            </h3>
            <p className="mt-2 text-muted">{localize(event.data.summary)}</p>
            <h4 className="mt-6 flex items-center gap-2 font-bold text-navy">
              <Icon name="check" className="h-4 w-4 text-primary" />
              {t('details.eligibility', { ns: 'events' })}
            </h4>
            <ul className="mt-3 space-y-2">
              {event.data.eligibility.map((item) => (
                <li key={localize(item)} className="flex gap-2 text-sm text-muted">
                  <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{localize(item)}</span>
                </li>
              ))}
            </ul>
            <h4 className="mt-6 flex items-center gap-2 font-bold text-navy">
              <Icon name="events" className="h-4 w-4 text-primary" />
              {t('home.admissionSteps')}
            </h4>
            <ol className="mt-3 space-y-2 text-sm text-muted">
              {[t('home.stepOpen'), t('home.stepApply'), t('home.stepPay'), t('home.stepCopy')].map((step, index) => (
                <li key={step} className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-soft text-xs font-bold text-primary">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line bg-primary-soft p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Icon name="calendar" className="h-5 w-5 text-primary" />
              {t('home.deadlines')}
            </h3>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="font-semibold text-navy">{t('home.applicationWindow')}</dt>
                <dd className="mt-1 text-muted">{formatDateRange(event.data.startDate, event.data.endDate, locale)}</dd>
              </div>
              {event.data.enrollmentStart && event.data.enrollmentEnd ? (
                <div>
                  <dt className="font-semibold text-navy">{t('home.enrollmentWindow')}</dt>
                  <dd className="mt-1 text-muted">
                    {formatDateRange(event.data.enrollmentStart, event.data.enrollmentEnd, locale)}
                  </dd>
                </div>
              ) : null}
            </dl>
            {event.data.circularUrl ? (
              <a
                className="mt-6 inline-flex items-center gap-2 font-semibold"
                href={event.data.circularUrl}
                download
              >
                <Icon name="download" className="h-4 w-4" />
                {t('home.downloadCircular')}
              </a>
            ) : null}
            <div className="mt-6 flex flex-col gap-3">
              {event.data.canApply ? (
                <ButtonLink to={paths.apply(event.data.id)} size="lg">
                  <Icon name="apply" />
                  {t('home.applyNow')}
                </ButtonLink>
              ) : null}
              <ButtonLink to={paths.event(event.data.id)} variant="secondary">
                <Icon name="events" />
                {t('home.viewDetails')}
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </HomeSection>
  )
}
