import { useLocale } from '../app/providers/LocaleProvider'
import { useNotices } from '../features/notices/hooks/useNotices'
import { formatDate } from '../shared/lib/dates'
import { toPlainText } from '../shared/lib/sanitize'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Card, EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { Icon, IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function NoticesPage() {
  const { locale, localize, tx } = useLocale()
  const notices = useNotices()
  useDocumentTitle(`${tx('notices')} | BKSP`)

  return (
    <div className="container-page py-10">
      <PageHeader icon={<IconBadge name="notices" />} title={tx('notices')} />
      {notices.status === 'loading' ? <PageSkeleton label={tx('loading')} /> : null}
      {notices.status === 'error' ? (
        <ErrorState title={tx('errorTitle')} body={tx('errorBody')} retryLabel={tx('retry')} onRetry={notices.reload} />
      ) : null}
      {notices.data?.items.length === 0 ? <EmptyState title={tx('emptyTitle')} body={tx('emptyBody')} /> : null}
      <ul className="space-y-3">
        {notices.data?.items.map((notice) => (
          <li key={notice.id}>
            <Card>
              <div className="flex items-start gap-3">
                <IconBadge name="notices" />
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-sm text-muted">
                    <Icon name="events" className="h-4 w-4" />
                    {formatDate(notice.date, locale)}
                  </p>
                  <h2 className="text-lg font-bold text-navy">{localize(notice.title)}</h2>
                  <p className="mt-2">{toPlainText(localize(notice.body))}</p>
                  {notice.href ? (
                    <a className="mt-2 inline-block underline" href={notice.href}>
                      bksp.gov.bd
                    </a>
                  ) : null}
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  )
}
