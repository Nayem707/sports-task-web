import { Link } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { paths } from '../app/router/paths'
import { useDashboard } from '../features/dashboard/hooks/useDashboard'
import { formatBdt } from '../shared/lib/money'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { ButtonLink } from '../shared/ui/Button'
import { Card, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { PageHeader } from '../shared/ui/PageHeader'

export default function DashboardPage() {
  const { locale, tx } = useLocale()
  const dashboard = useDashboard()
  useDocumentTitle(`${tx('dashboard')} | BKSP`)

  if (dashboard.status === 'loading') return <PageSkeleton label={tx('loading')} />
  if (dashboard.status === 'error' || !dashboard.data) {
    return (
      <div className="container-page py-10">
        <ErrorState title={tx('errorTitle')} body={dashboard.error?.message ?? tx('errorBody')} retryLabel={tx('retry')} onRetry={dashboard.reload} />
      </div>
    )
  }

  const data = dashboard.data
  return (
    <div className="container-page py-10">
      <PageHeader
        title={`${locale === 'bn' ? 'স্বাগতম' : 'Welcome'}, ${data.user.name}`}
        lead={`${data.user.userId} · ${data.program}`}
        actions={<ButtonLink to={paths.fees}>{tx('fees')}</ButtonLink>}
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="font-bold text-navy">{tx('fees')}</h2>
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
          <h2 className="font-bold text-navy">{locale === 'bn' ? 'আবেদন' : 'Applications'}</h2>
          {data.applications.length === 0 ? (
            <p className="mt-2 text-muted">{locale === 'bn' ? 'এই সেশনে কোনো আবেদন নেই।' : 'No applications in this session.'}</p>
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
