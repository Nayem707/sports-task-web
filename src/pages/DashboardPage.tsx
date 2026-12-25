import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { useDashboard } from '../features/dashboard/hooks/useDashboard'
import { formatBdt } from '../shared/lib/money'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { ButtonLink } from '../shared/ui/Button'
import { Card, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { PageHeader } from '../shared/ui/PageHeader'

export default function DashboardPage() {
  const { locale, t } = useLocale(['dashboard', 'common'])
  const dashboard = useDashboard()
  useDocumentTitle(`${t('nav.dashboard', { ns: 'common' })} | BKSP`)

  if (dashboard.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (dashboard.status === 'error' || !dashboard.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={dashboard.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={dashboard.reload}
        />
      </div>
    )
  }

  const data = dashboard.data
  return (
    <div className="container-page py-10">
      <PageHeader
        title={t('welcome', { name: data.user.name })}
        lead={`${data.user.userId} · ${data.program}`}
        actions={<ButtonLink to={paths.fees}>{t('site.fees', { ns: 'common' })}</ButtonLink>}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-bold text-navy">{t('site.fees', { ns: 'common' })}</h2>
          <ul className="mt-3 space-y-2">
            {data.invoices.map((invoice) => (
              <li key={invoice.id} className="flex justify-between gap-3">
                <span>{invoice.title}</span>
                <span>
                  {formatBdt(invoice.amount, locale)} · {invoice.status}
                </span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="font-bold text-navy">{t('applications')}</h2>
          {data.applications.length === 0 ? (
            <p className="mt-2 text-muted">{t('noApplications')}</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {data.applications.map((item) => (
                <li key={item.id}>
                  <Link to={paths.applicationCopy(item.id)}>{item.id}</Link> · {item.status}
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}
