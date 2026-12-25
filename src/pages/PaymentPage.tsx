import { useParams } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { useApplicantPayment } from '../features/payments/hooks/usePaymentFlow'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { formatBdt } from '../shared/lib/money'
import { Button, ButtonLink } from '../shared/ui/Button'
import { Alert, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { FormField, SelectInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'
import { Stepper } from '../shared/ui/Stepper'

export default function PaymentPage() {
  const { applicationId = '' } = useParams()
  const { locale, t } = useLocale(['payments', 'admission', 'common'])
  const flow = useApplicantPayment(applicationId)
  useDocumentTitle(`${t('nav.pay', { ns: 'common' })} | BKSP`)

  if (flow.application.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (flow.application.status === 'error' || !flow.application.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={flow.application.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={flow.application.reload}
        />
      </div>
    )
  }

  const record = flow.application.data
  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader title={t('payTitle')} lead={record.id} />
      <Stepper
        current={1}
        icons={['apply', 'pay', 'copy']}
        steps={[
          t('steps.form', { ns: 'admission' }),
          t('steps.payment', { ns: 'admission' }),
          t('steps.copy', { ns: 'admission' }),
        ]}
      />
      <Alert tone="info">{t('site.paymentTrust', { ns: 'common' })}</Alert>
      {record.status === 'paid' ? (
        <div className="mt-4 space-y-3">
          <Alert tone="success">{t('complete')}</Alert>
          <ButtonLink to={paths.applicationCopy(record.id)}>{t('nav.downloadCopy', { ns: 'common' })}</ButtonLink>
        </div>
      ) : (
        <form
          className="mt-4 space-y-4 rounded-2xl border border-line bg-white p-5"
          onSubmit={(event) => {
            event.preventDefault()
            void flow.startPayment()
          }}
        >
          {flow.error ? <Alert tone="danger">{flow.error}</Alert> : null}
          <p>
            {t('applicant')}: <strong>{record.applicant.nameEn}</strong>
          </p>
          <p className="text-2xl font-bold text-navy">{formatBdt(record.feeAmount, locale)}</p>
          <FormField id="provider" label={t('gateway')}>
            <SelectInput id="provider" value="ekpay" disabled>
              <option value="ekpay">Ekpay</option>
            </SelectInput>
          </FormField>
          <FormField id="operator" label={t('operator')}>
            <SelectInput
              id="operator"
              value={flow.operator}
              onChange={(e) => flow.setOperator(e.target.value as typeof flow.operator)}
            >
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="other">{t('other')}</option>
            </SelectInput>
          </FormField>
          <Button type="submit" size="lg" disabled={flow.submitting}>
            {flow.submitting ? t('status.loading', { ns: 'common' }) : t('continueEkpay')}
          </Button>
        </form>
      )}
    </div>
  )
}
