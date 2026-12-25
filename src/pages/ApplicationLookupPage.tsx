import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { paths } from '../app/router/paths'
import { lookupApplication } from '../shared/api/applications'
import { normalizeError } from '../shared/api/errors'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function ApplicationLookupPage() {
  const { locale, tx } = useLocale()
  const navigate = useNavigate()
  useDocumentTitle(`${tx('downloadCopy')} | BKSP`)
  const [applicationId, setApplicationId] = useState('')
  const [birthRegistration, setBirthRegistration] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const record = await lookupApplication(applicationId, birthRegistration)
      navigate(paths.applicationCopy(record.id))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-page max-w-xl py-10">
      <PageHeader
        title={locale === 'bn' ? 'আবেদনপত্র ডাউনলোড' : 'Download applicant copy'}
        lead={locale === 'bn' ? 'আবেদন নম্বর ও জন্মনিবন্ধন দিয়ে কপি খুঁজুন।' : 'Find your copy with the application ID and birth registration number.'}
      />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        <FormField id="applicationId" label={locale === 'bn' ? 'আবেদন নম্বর' : 'Application ID'} required>
          <TextInput id="applicationId" value={applicationId} onChange={(e) => setApplicationId(e.target.value)} required />
        </FormField>
        <FormField id="birthRegistration" label={locale === 'bn' ? 'জন্মনিবন্ধন নম্বর' : 'Birth registration number'} required>
          <TextInput id="birthRegistration" value={birthRegistration} onChange={(e) => setBirthRegistration(e.target.value)} required />
        </FormField>
        <Button type="submit" disabled={loading}>
          {loading ? tx('loading') : tx('continue')}
        </Button>
      </form>
    </div>
  )
}
