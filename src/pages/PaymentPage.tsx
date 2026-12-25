import { useParams } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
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
  const { locale, tx } = useLocale()
  const flow = useApplicantPayment(applicationId)
  useDocumentTitle(`${tx('pay')} | BKSP`)

  if (flow.application.status === 'loading') return <PageSkeleton label={tx('loading')} />
  if (flow.application.status === 'error' || !flow.application.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={tx('errorTitle')}
          body={flow.application.error?.message ?? tx('errorBody')}
          retryLabel={tx('retry')}
          onRetry={flow.application.reload}
        />
      </div>
    )
  }

  const record = flow.application.data
  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader title={locale === 'bn' ? 'আবেদন ফি পরিশোধ' : 'Pay application fee'} lead={record.id} />
      <Stepper
        current={1}
        icons={['apply', 'pay', 'copy']}
        steps={[
          locale === 'bn' ? 'ফরম পূরণ' : 'Fill form',
          locale === 'bn' ? 'পেমেন্ট' : 'Payment',
          locale === 'bn' ? 'আবেদনপত্র' : 'Applicant copy',
        ]}
      />
      <Alert tone="info">{tx('paymentTrust')}</Alert>
      {record.status === 'paid' ? (
        <div className="mt-4 space-y-3">
          <Alert tone="success">{locale === 'bn' ? 'পেমেন্ট সম্পন্ন হয়েছে।' : 'Payment is complete.'}</Alert>
          <ButtonLink to={paths.applicationCopy(record.id)}>{tx('downloadCopy')}</ButtonLink>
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
            {locale === 'bn' ? 'প্রার্থী' : 'Applicant'}: <strong>{record.applicant.nameEn}</strong>
          </p>
          <p className="text-2xl font-bold text-navy">{formatBdt(record.feeAmount, locale)}</p>
          <FormField id="provider" label={locale === 'bn' ? 'গেটওয়ে' : 'Gateway'}>
            <SelectInput id="provider" value="ekpay" disabled>
              <option value="ekpay">Ekpay</option>
            </SelectInput>
          </FormField>
          <FormField id="operator" label={locale === 'bn' ? 'অপারেটর' : 'Operator'}>
            <SelectInput
              id="operator"
              value={flow.operator}
              onChange={(e) => flow.setOperator(e.target.value as typeof flow.operator)}
            >
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="other">{locale === 'bn' ? 'অন্যান্য' : 'Other'}</option>
            </SelectInput>
          </FormField>
          <Button type="submit" size="lg" disabled={flow.submitting}>
            {flow.submitting ? tx('loading') : locale === 'bn' ? 'Ekpay-এ এগিয়ে যান' : 'Continue to Ekpay'}
          </Button>
        </form>
      )}
    </div>
  )
}
