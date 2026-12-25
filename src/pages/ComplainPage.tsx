import { useState, type FormEvent } from 'react'
import { useLocale } from '../app/providers/LocaleProvider'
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
  const { locale, tx } = useLocale()
  useDocumentTitle(`${tx('complain')} | BKSP`)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    if (required(name, tx('required')) || required(subject, tx('required')) || required(details, tx('required'))) {
      setError(tx('required'))
      return
    }
    try {
      const result = await submitComplaint({ name, phone, subject, details })
      setSuccess(`${locale === 'bn' ? 'অভিযোগ গ্রহণ করা হয়েছে' : 'Complaint received'}: ${result.ticketId}`)
    } catch (err) {
      setError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader
        title={tx('complain')}
        lead={
          locale === 'bn'
            ? `অনলাইন অভিযোগ অথবা জিআরএস: ${siteConfig.grievanceUrl}`
            : `Submit a complaint here or use GRS: ${siteConfig.grievanceUrl}`
        }
      />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={onSubmit}>
        {error ? <Alert tone="danger">{error}</Alert> : null}
        {success ? <Alert tone="success">{success}</Alert> : null}
        <FormField id="c-name" label={locale === 'bn' ? 'নাম' : 'Name'} required>
          <TextInput id="c-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField id="c-phone" label={locale === 'bn' ? 'মোবাইল' : 'Phone'}>
          <TextInput id="c-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="c-subject" label={locale === 'bn' ? 'বিষয়' : 'Subject'} required>
          <TextInput id="c-subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </FormField>
        <FormField id="c-details" label={locale === 'bn' ? 'বিস্তারিত' : 'Details'} required>
          <TextArea id="c-details" value={details} onChange={(e) => setDetails(e.target.value)} />
        </FormField>
        <Button type="submit">{tx('submit')}</Button>
      </form>
    </div>
  )
}
