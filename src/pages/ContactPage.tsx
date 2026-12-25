import { useState, type FormEvent } from 'react'
import { useLocale } from '../i18n/hooks/useLocale'
import { submitContact } from '../shared/api/notices'
import { normalizeError } from '../shared/api/errors'
import { siteConfig } from '../shared/config/site'
import { isEmail, required } from '../shared/lib/validation'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { FormField, TextArea, TextInput } from '../shared/ui/FormField'
import { Icon, IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function ContactPage() {
  const { t } = useLocale()
  useDocumentTitle(`${t('nav.contact')} | BKSP`)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<'form.required' | 'form.invalidEmail' | 'api' | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [ticketId, setTicketId] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setApiError(null)
    setTicketId(null)
    if (required(name, true) || required(message, true)) {
      setError('form.required')
      return
    }
    if (email && !isEmail(email)) {
      setError('form.invalidEmail')
      return
    }
    try {
      const result = await submitContact({ name, email, phone, message })
      setTicketId(result.ticketId)
    } catch (err) {
      setError('api')
      setApiError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page grid gap-8 py-10 md:grid-cols-2">
      <div>
        <PageHeader icon={<IconBadge name="contact" />} title={t('nav.contact')} />
        <p className="flex items-start gap-2">
          <Icon name="location" className="mt-1 h-5 w-5 shrink-0 text-primary" />
          {t('site.address')}
        </p>
        <p className="mt-2 flex items-center gap-2">
          <Icon name="phone" className="h-5 w-5 shrink-0 text-primary" />
          {siteConfig.phone}
        </p>
        <p className="flex items-center gap-2">
          <Icon name="contact" className="h-5 w-5 shrink-0 text-primary" />
          {siteConfig.email}
        </p>
        <p className="mt-4 flex items-center gap-2 text-sm text-muted">
          <Icon name="phone" className="h-4 w-4 shrink-0" />
          {t('pages.admissionHelp')}: {siteConfig.admissionPhone}
        </p>
      </div>
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error === 'form.required' || error === 'form.invalidEmail' ? <Alert tone="danger">{t(error)}</Alert> : null}
        {error === 'api' && apiError ? <Alert tone="danger">{apiError}</Alert> : null}
        {ticketId ? <Alert tone="success">{t('pages.ticket', { id: ticketId })}</Alert> : null}
        <FormField id="contact-name" label={t('form.name')} required>
          <TextInput id="contact-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField id="contact-email" label={t('form.email')}>
          <TextInput id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField id="contact-phone" label={t('form.phone')}>
          <TextInput id="contact-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="contact-message" label={t('form.message')} required>
          <TextArea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} />
        </FormField>
        <Button type="submit">{t('actions.submit')}</Button>
      </form>
    </div>
  )
}
