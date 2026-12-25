import { useState, type FormEvent } from 'react'
import { useLocale } from '../i18n/hooks/useLocale'
import { submitComplaint } from '../shared/api/notices'
import { normalizeError } from '../shared/api/errors'
import { siteConfig } from '../shared/config/site'
import { required } from '../shared/lib/validation'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextArea, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function ComplainPage() {
  const { t } = useLocale()
  useDocumentTitle(`${t('nav.complain')} | BKSP`)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState<'form.required' | 'api' | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [ticketId, setTicketId] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setApiError(null)
    if (required(name, true) || required(subject, true) || required(details, true)) {
      setError('form.required')
      return
    }
    try {
      const result = await submitComplaint({ name, phone, subject, details })
      setTicketId(result.ticketId)
    } catch (err) {
      setError('api')
      setApiError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader title={t('nav.complain')} lead={t('pages.complainLead', { url: siteConfig.grievanceUrl })} />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error === 'form.required' ? <Alert tone="danger">{t('form.required')}</Alert> : null}
        {error === 'api' && apiError ? <Alert tone="danger">{apiError}</Alert> : null}
        {ticketId ? <Alert tone="success">{t('pages.complaintReceived', { id: ticketId })}</Alert> : null}
        <FormField id="c-name" label={t('form.name')} required>
          <TextInput id="c-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField id="c-phone" label={t('form.phone')}>
          <TextInput id="c-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="c-subject" label={t('pages.subject')} required>
          <TextInput id="c-subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </FormField>
        <FormField id="c-details" label={t('pages.details')} required>
          <TextArea id="c-details" value={details} onChange={(e) => setDetails(e.target.value)} />
        </FormField>
        <Button type="submit">{t('actions.submit')}</Button>
      </form>
    </div>
  )
}
