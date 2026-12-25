import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { confirmPayment, getPayment } from '../shared/api/payments'
import { normalizeError } from '../shared/api/errors'
import { useAsync } from '../shared/hooks/useAsync'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { formatBdt } from '../shared/lib/money'
import { Button } from '../shared/ui/Button'
import { Alert, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { PageHeader } from '../shared/ui/PageHeader'

export default function PaymentGatewayPage() {
  const { paymentId = '' } = useParams()
  const { locale, t } = useLocale(['payments', 'common'])
  const navigate = useNavigate()
  const payment = useAsync(() => getPayment(paymentId), [paymentId])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  useDocumentTitle('Ekpay | BKSP')

  async function finish(outcome: 'paid' | 'cancel') {
    setBusy(true)
    setError(null)
    try {
      const result = await confirmPayment(paymentId, outcome)
      if (result.purpose === 'college-fee') navigate(paths.fees)
      else if (outcome === 'paid') navigate(paths.applicationCopy(result.referenceId))
      else navigate(paths.payment(result.referenceId))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setBusy(false)
    }
  }

  if (payment.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (payment.status === 'error' || !payment.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={payment.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={payment.reload}
        />
      </div>
    )
  }

  return (
    <div className="container-page max-w-xl py-10">
      <PageHeader title="Ekpay" lead={t('gatewayPage.lead')} />
      <div className="space-y-4 rounded-2xl border border-line bg-white p-5">
        <Alert tone="warning">{t('site.paymentTrust', { ns: 'common' })}</Alert>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        <p>
          {t('operator')}: <strong>{payment.data.operator}</strong>
        </p>
        <p className="text-2xl font-bold">{formatBdt(payment.data.amount, locale)}</p>
        <div className="flex flex-wrap gap-3">
          <Button disabled={busy} onClick={() => void finish('paid')}>
            {t('gatewayPage.confirm')}
          </Button>
          <Button variant="ghost" disabled={busy} onClick={() => void finish('cancel')}>
            {t('gatewayPage.cancel')}
          </Button>
        </div>
      </div>
    </div>
  )
}
