import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { paths } from '../app/router/paths'
import { getApplication } from '../shared/api/applications'
import { normalizeError } from '../shared/api/errors'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function PaymentLookupPage() {
  const { locale, tx } = useLocale()
  const navigate = useNavigate()
  useDocumentTitle(`${tx('pay')} | BKSP`)
  const [applicationId, setApplicationId] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    try {
      const record = await getApplication(applicationId.trim())
      navigate(paths.payment(record.id))
    } catch (err) {
      setError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page max-w-xl py-10">
      <PageHeader
        title={locale === 'bn' ? 'অপরিশোধিত পেমেন্ট' : 'Make payment if not paid'}
        lead={locale === 'bn' ? 'আবেদন নম্বর দিয়ে পেমেন্ট পাতায় যান।' : 'Enter your application ID to continue payment.'}
      />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        <FormField id="pay-applicationId" label={locale === 'bn' ? 'আবেদন নম্বর' : 'Application ID'} required>
          <TextInput id="pay-applicationId" value={applicationId} onChange={(e) => setApplicationId(e.target.value)} required />
        </FormField>
        <Button type="submit">{tx('continue')}</Button>
      </form>
    </div>
  )
}
