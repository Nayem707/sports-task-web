import { useState, type FormEvent } from 'react'
import { useLocale } from '../app/providers/LocaleProvider'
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
  const { locale, tx } = useLocale()
  useDocumentTitle(`${tx('contact')} | BKSP`)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setSuccess(null)
    if (required(name, tx('required')) || required(message, tx('required'))) {
      setError(tx('required'))
      return
    }
    if (email && !isEmail(email)) {
      setError(tx('invalidEmail'))
      return
    }
    try {
      const result = await submitContact({ name, email, phone, message })
      setSuccess(`${locale === 'bn' ? 'টিকেট' : 'Ticket'}: ${result.ticketId}`)
    } catch (err) {
      setError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page grid gap-8 py-10 md:grid-cols-2">
      <div>
        <PageHeader icon={<IconBadge name="contact" />} title={tx('contact')} />
        <p className="flex items-start gap-2">
          <Icon name="location" className="mt-1 h-5 w-5 shrink-0 text-primary" />
          {locale === 'bn' ? siteConfig.addressBn : siteConfig.addressEn}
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
          {locale === 'bn' ? 'ভর্তি সহায়তা' : 'Admission help'}: {siteConfig.admissionPhone}
        </p>
      </div>
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        {success ? <Alert tone="success">{success}</Alert> : null}
        <FormField id="contact-name" label={locale === 'bn' ? 'নাম' : 'Name'} required>
          <TextInput id="contact-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField id="contact-email" label="Email">
          <TextInput id="contact-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField id="contact-phone" label={locale === 'bn' ? 'মোবাইল' : 'Phone'}>
          <TextInput id="contact-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="contact-message" label={locale === 'bn' ? 'বার্তা' : 'Message'} required>
          <TextArea id="contact-message" value={message} onChange={(e) => setMessage(e.target.value)} />
        </FormField>
        <Button type="submit">{tx('submit')}</Button>
      </form>
    </div>
  )
}
