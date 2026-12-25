import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { useFees } from '../features/dashboard/hooks/useDashboard'
import { initiatePayment, resolveGatewayRedirect } from '../shared/api/payments'
import { normalizeError } from '../shared/api/errors'
import { formatBdt } from '../shared/lib/money'
import { formatDate } from '../shared/lib/dates'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert, Card, EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { PageHeader } from '../shared/ui/PageHeader'

export default function FeesPage() {
  const { locale, t } = useLocale(['payments', 'common'])
  const fees = useFees()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [payingId, setPayingId] = useState<string | null>(null)
  useDocumentTitle(`${t('site.fees', { ns: 'common' })} | BKSP`)

  async function pay(invoiceId: string) {
    setPayingId(invoiceId)
    setError(null)
    try {
      const payment = await initiatePayment({
        purpose: 'college-fee',
        referenceId: invoiceId,
        provider: 'ekpay',
        operator: 'bkash',
      })
      navigate(resolveGatewayRedirect(payment))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setPayingId(null)
    }
  }

  if (fees.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (fees.status === 'error' || !fees.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={fees.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={fees.reload}
        />
      </div>
    )
  }

  return (
    <div className="container-page py-10">
      <PageHeader title={t('site.fees', { ns: 'common' })} lead={t('site.paymentTrust', { ns: 'common' })} />
      {error ? <Alert tone="danger">{error}</Alert> : null}
      {fees.data.items.length === 0 ? (
        <EmptyState title={t('feedback.emptyTitle', { ns: 'common' })} body={t('feedback.emptyBody', { ns: 'common' })} />
      ) : null}
      <div className="mt-4 space-y-3">
        {fees.data.items.map((invoice) => (
          <Card key={invoice.id}>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-bold text-navy">{invoice.title}</h2>
                <p className="text-sm text-muted">
                  {formatDate(invoice.dueDate, locale)} · {invoice.status}
                </p>
                <p className="text-xl font-bold">{formatBdt(invoice.amount, locale)}</p>
              </div>
              {invoice.status === 'paid' ? (
                <Alert tone="success">{t('status.paid', { ns: 'common' })}</Alert>
              ) : (
                <Button disabled={payingId === invoice.id} onClick={() => void pay(invoice.id)}>
                  {payingId === invoice.id ? t('status.loading', { ns: 'common' }) : t('payWithEkpay')}
                </Button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
