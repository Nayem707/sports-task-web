import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { pageImports, prefetch } from '../app/router/prefetch'
import { EventCard } from '../features/events/components/EventCard'
import { useEventList } from '../features/events/hooks/useEvents'
import { useNotices } from '../features/notices/hooks/useNotices'
import { formatDate } from '../shared/lib/dates'
import { toPlainText } from '../shared/lib/sanitize'
import { ButtonLink } from '../shared/ui/Button'
import { Card, EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { Icon, type IconName } from '../shared/ui/Icon'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'

export default function HomePage() {
  const { locale, t, localize } = useLocale()
  useDocumentTitle(`BKSP | ${t('site.name')}`)
  const events = useEventList({ status: 'running' })
  const notices = useNotices()

  const actions: Array<{ to: string; label: string; preload: () => Promise<unknown>; icon: IconName }> = [
    { to: paths.events, label: t('nav.apply'), preload: pageImports.events, icon: 'apply' },
    { to: paths.applicationLookup, label: t('nav.downloadCopy'), preload: pageImports.applicationLookup, icon: 'copy' },
    { to: paths.paymentLookup, label: t('nav.pay'), preload: pageImports.paymentLookup, icon: 'pay' },
    { to: paths.results, label: t('nav.results'), preload: pageImports.results, icon: 'results' },
    { to: paths.login, label: t('home.studentLoginCta'), preload: pageImports.login, icon: 'login' },
  ]

  return (
    <>
      <section className="bg-primary text-white">
        <div className="container-page grid gap-8 py-14 md:grid-cols-[1.4fr_0.8fr] md:items-center">
          <div>
            <p className="text-gold">{t('site.tagline')}</p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{t('home.heroTitle')}</h1>
            <p className="mt-4 max-w-2xl text-lg text-white/90">{t('home.heroLead')}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink to={paths.event('admission-2027')} size="lg" className="w-full sm:w-auto">
                <Icon name="apply" />
                {t('home.admissionCta')}
              </ButtonLink>
              <ButtonLink
                to={paths.login}
                variant="ghost"
                size="lg"
                className="w-full border-white text-white hover:bg-white/10 sm:w-auto"
              >
                <Icon name="login" />
                {t('home.studentLoginCta')}
              </ButtonLink>
            </div>
          </div>
          <Card className="bg-white text-ink">
            <h2 className="text-lg font-bold text-navy">{t('home.directorTitle')}</h2>
            <p className="mt-2">{t('home.directorName')}</p>
            <p className="mt-4 text-sm text-muted">{t('site.fraudWarning')}</p>
          </Card>
        </div>
      </section>

      <section className="container-page py-10">
        <h2 className="text-2xl font-bold text-navy">{t('home.quickActions')}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {actions.map((action) => (
            <li key={action.to}>
              <Link
                to={action.to}
                className="flex min-h-20 items-center gap-3 rounded-2xl border border-line bg-white p-4 font-semibold text-navy no-underline shadow-[var(--shadow-card)] hover:border-primary"
                onMouseEnter={() => prefetch(action.preload)}
                onFocus={() => prefetch(action.preload)}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={action.icon} className="h-5 w-5" />
                </span>
                {action.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page grid gap-8 py-6 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-navy">{t('home.latestNotices')}</h2>
            <Link to={paths.notices}>{t('actions.viewAll')}</Link>
          </div>
          {notices.status === 'loading' ? <PageSkeleton label={t('status.loading')} /> : null}
          {notices.status === 'error' ? (
            <ErrorState title={t('feedback.errorTitle')} body={t('feedback.errorBody')} retryLabel={t('actions.retry')} onRetry={notices.reload} />
          ) : null}
          {notices.data?.items.length === 0 ? <EmptyState title={t('feedback.emptyTitle')} body={t('feedback.emptyBody')} /> : null}
          <ul className="space-y-3">
            {notices.data?.items.slice(0, 3).map((notice) => (
              <li key={notice.id}>
                <Card>
                  <p className="text-sm text-muted">{formatDate(notice.date, locale)}</p>
                  <h3 className="font-bold text-navy">{localize(notice.title)}</h3>
                  <p className="mt-1 text-sm">{toPlainText(localize(notice.body))}</p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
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
      </section>
    </>
  )
}
