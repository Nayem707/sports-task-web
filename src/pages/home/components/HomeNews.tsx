import { useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useNotices } from '@/pages/notices'
import { useMediaList } from '@/pages/media/hooks/useMedia'
import { useResultList } from '@/pages/results/hooks/useResults'
import { formatDate } from '@/shared/lib/formatDate'
import { toPlainText } from '@/shared/lib/sanitize'
import { EmptyState, ErrorState, Skeleton } from '@/shared/ui/Feedback'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const tabs = ['news', 'notices', 'circulars', 'results'] as const
type Tab = (typeof tabs)[number]

export function HomeNews() {
  const { locale, localize, t } = useLocale()
  const [tab, setTab] = useState<Tab>('news')
  const tabListId = useId()
  const notices = useNotices()
  const circulars = useMediaList('guideline')
  const results = useResultList('')
  const circularItems = (circulars.data?.items ?? []).filter((item) => item.fileUrl.includes('/circulars/'))

  const tabLabel: Record<Tab, string> = {
    news: t('home.tabNews'),
    notices: t('home.tabNotices'),
    circulars: t('home.tabCirculars'),
    results: t('home.tabResults'),
  }
  const tabIcon: Record<Tab, IconName> = {
    news: 'notices',
    notices: 'notices',
    circulars: 'copy',
    results: 'results',
  }

  return (
    <HomeSection id="news" title={t('home.newsTitle')} lead={t('home.newsLead')} icon="notices">
      <div role="tablist" aria-label={t('home.newsTitle')} className="mb-6 flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            id={`${tabListId}-${item}`}
            aria-selected={tab === item}
            aria-controls={`${tabListId}-panel`}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition ${
              tab === item ? 'bg-primary text-white' : 'border border-line bg-white text-navy hover:border-primary'
            }`}
            onClick={() => setTab(item)}
          >
            <Icon name={tabIcon[item]} className="h-4 w-4" />
            {tabLabel[item]}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${tabListId}-panel`} aria-labelledby={`${tabListId}-${tab}`}>
        {tab === 'news' || tab === 'notices' ? (
          <NoticePanel
            loading={notices.status === 'loading'}
            error={notices.status === 'error'}
            errorMessage={notices.error?.message}
            onRetry={notices.reload}
            items={notices.data?.items ?? []}
            locale={locale}
            localize={localize}
            compact={tab === 'notices'}
            viewAllTo={paths.notices}
            viewAllLabel={t('actions.viewAll')}
            emptyTitle={t('feedback.emptyTitle')}
            emptyBody={t('feedback.emptyBody')}
            errorTitle={t('feedback.errorTitle')}
            errorBody={t('feedback.errorBody')}
            retryLabel={t('actions.retry')}
            loadingLabel={t('status.loading')}
          />
        ) : null}
        {tab === 'circulars' ? (
          <DocumentPanel
            loading={circulars.status === 'loading'}
            error={circulars.status === 'error'}
            errorMessage={circulars.error?.message}
            onRetry={circulars.reload}
            items={circularItems.map((item) => ({
              id: item.id,
              title: localize(item.title),
              date: formatDate(item.publishedAt, locale),
              href: item.fileUrl,
            }))}
            emptyTitle={t('feedback.emptyTitle')}
            emptyBody={t('feedback.emptyBody')}
            errorTitle={t('feedback.errorTitle')}
            errorBody={t('feedback.errorBody')}
            retryLabel={t('actions.retry')}
            loadingLabel={t('status.loading')}
            viewAllTo={paths.mediaResults}
            viewAllLabel={t('actions.viewAll')}
          />
        ) : null}
        {tab === 'results' ? (
          <DocumentPanel
            loading={results.status === 'loading'}
            error={results.status === 'error'}
            errorMessage={results.error?.message}
            onRetry={results.reload}
            items={(results.data?.items ?? []).map((item) => ({
              id: item.id,
              title: localize(item.eventTitle),
              date: formatDate(item.publishedAt, locale),
              href: paths.results,
            }))}
            emptyTitle={t('feedback.emptyTitle')}
            emptyBody={t('feedback.emptyBody')}
            errorTitle={t('feedback.errorTitle')}
            errorBody={t('feedback.errorBody')}
            retryLabel={t('actions.retry')}
            loadingLabel={t('status.loading')}
            viewAllTo={paths.results}
            viewAllLabel={t('actions.viewAll')}
          />
        ) : null}
      </div>
    </HomeSection>
  )
}

function NoticePanel({
  loading,
  error,
  errorMessage,
  onRetry,
  items,
  locale,
  localize,
  compact,
  viewAllTo,
  viewAllLabel,
  emptyTitle,
  emptyBody,
  errorTitle,
  errorBody,
  retryLabel,
  loadingLabel,
}: {
  loading: boolean
  error: boolean
  errorMessage?: string
  onRetry: () => void
  items: Array<{ id: string; date: string; title: { bn: string; en: string }; body: { bn: string; en: string }; href?: string }>
  locale: 'bn' | 'en'
  localize: (value: { bn: string; en: string }) => string
  compact: boolean
  viewAllTo: string
  viewAllLabel: string
  emptyTitle: string
  emptyBody: string
  errorTitle: string
  errorBody: string
  retryLabel: string
  loadingLabel: string
}) {
  if (loading) {
    return (
      <div role="status" aria-label={loadingLabel} className="space-y-3">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    )
  }
  if (error) {
    return <ErrorState title={errorTitle} body={errorMessage ?? errorBody} retryLabel={retryLabel} onRetry={onRetry} />
  }
  if (items.length === 0) return <EmptyState title={emptyTitle} body={emptyBody} />

  return (
    <div>
      <ul className="space-y-3">
        {items.slice(0, 4).map((notice) => (
          <li key={notice.id} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="calendar" className="h-4 w-4" />
              {formatDate(notice.date, locale)}
            </p>
            <h3 className="mt-1 font-bold text-navy">
              {notice.href ? (
                <a href={notice.href}>{localize(notice.title)}</a>
              ) : (
                <Link to={viewAllTo}>{localize(notice.title)}</Link>
              )}
            </h3>
            {compact ? null : <p className="mt-2 text-sm text-muted">{toPlainText(localize(notice.body))}</p>}
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link className="inline-flex items-center gap-1.5" to={viewAllTo}>
          {viewAllLabel}
          <Icon name="chevronRight" className="h-4 w-4" />
        </Link>
      </p>
    </div>
  )
}

function DocumentPanel({
  loading,
  error,
  errorMessage,
  onRetry,
  items,
  emptyTitle,
  emptyBody,
  errorTitle,
  errorBody,
  retryLabel,
  loadingLabel,
  viewAllTo,
  viewAllLabel,
}: {
  loading: boolean
  error: boolean
  errorMessage?: string
  onRetry: () => void
  items: Array<{ id: string; title: string; date: string; href: string }>
  emptyTitle: string
  emptyBody: string
  errorTitle: string
  errorBody: string
  retryLabel: string
  loadingLabel: string
  viewAllTo: string
  viewAllLabel: string
}) {
  if (loading) {
    return (
      <div role="status" aria-label={loadingLabel} className="space-y-3">
        <Skeleton className="h-20" />
        <Skeleton className="h-20" />
      </div>
    )
  }
  if (error) {
    return <ErrorState title={errorTitle} body={errorMessage ?? errorBody} retryLabel={retryLabel} onRetry={onRetry} />
  }
  if (items.length === 0) return <EmptyState title={emptyTitle} body={emptyBody} />

  return (
    <div>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="calendar" className="h-4 w-4" />
              {item.date}
            </p>
            <h3 className="mt-1 font-bold text-navy">
              {item.href.startsWith('/') && !item.href.startsWith('/media') ? (
                <Link to={item.href}>{item.title}</Link>
              ) : (
                <a href={item.href}>{item.title}</a>
              )}
            </h3>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <Link className="inline-flex items-center gap-1.5" to={viewAllTo}>
          {viewAllLabel}
          <Icon name="chevronRight" className="h-4 w-4" />
        </Link>
      </p>
    </div>
  )
}
