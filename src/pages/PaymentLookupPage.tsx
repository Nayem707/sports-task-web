import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { getApplication } from '../shared/api/applications'
import { normalizeError } from '../shared/api/errors'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function PaymentLookupPage() {
  const { t } = useLocale(['payments', 'common'])
  const navigate = useNavigate()
  useDocumentTitle(`${t('nav.pay', { ns: 'common' })} | BKSP`)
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
      <PageHeader title={t('lookup.title')} lead={t('lookup.lead')} />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        <FormField id="pay-applicationId" label={t('lookup.applicationId')} required>
          <TextInput id="pay-applicationId" value={applicationId} onChange={(e) => setApplicationId(e.target.value)} required />
        </FormField>
        <Button type="submit">{t('actions.continue', { ns: 'common' })}</Button>
      </form>
    </div>
  )
}
