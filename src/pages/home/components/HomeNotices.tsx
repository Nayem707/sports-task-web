import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useNotices } from '@/pages/notices'
import { formatDate } from '@/shared/lib/formatDate'
import { toPlainText } from '@/shared/lib/sanitize'
import { Card, EmptyState, ErrorState, PageSkeleton } from '@/shared/ui/Feedback'

export function HomeNotices() {
  const { locale, t, localize } = useLocale()
  const notices = useNotices()

  return (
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
  )
}
