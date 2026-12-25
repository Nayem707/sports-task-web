import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { paths } from '../app/router/paths'
import { lookupApplication } from '../shared/api/applications'
import { normalizeError } from '../shared/api/errors'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function ApplicationLookupPage() {
  const { t } = useLocale(['admission', 'common'])
  const navigate = useNavigate()
  useDocumentTitle(`${t('nav.downloadCopy', { ns: 'common' })} | BKSP`)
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
      <PageHeader title={t('lookup.title')} lead={t('lookup.lead')} />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        <FormField id="applicationId" label={t('lookup.applicationId')} required>
          <TextInput id="applicationId" value={applicationId} onChange={(e) => setApplicationId(e.target.value)} required />
        </FormField>
        <FormField id="birthRegistration" label={t('fields.birthRegistration')} required>
          <TextInput id="birthRegistration" value={birthRegistration} onChange={(e) => setBirthRegistration(e.target.value)} required />
        </FormField>
        <Button type="submit" disabled={loading}>
          {loading ? t('status.loading', { ns: 'common' }) : t('actions.continue', { ns: 'common' })}
        </Button>
      </form>
    </div>
  )
}
