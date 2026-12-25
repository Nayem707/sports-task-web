import { useState, type FormEvent } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { submitOrganization } from '@/shared/api/notices'
import { normalizeError } from '@/shared/api/errors'
import { isBdMobile, isEmail, required } from '@/shared/lib/validators'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { Button } from '@/shared/ui/Button'
import { Alert } from '@/shared/ui/Feedback'
import { FormField, TextArea, TextInput } from '@/shared/ui/FormField'
import { PageHeader } from '@/shared/ui/PageHeader'

export default function OrganizationPage() {
  const { t } = useLocale()
  useDocumentTitle(`${t('nav.organization')} | BKSP`)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState<'form.required' | 'form.invalidMobile' | 'form.invalidEmail' | 'api' | null>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [ticketId, setTicketId] = useState<string | null>(null)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setApiError(null)
    setTicketId(null)
    if (required(name, true) || required(phone, true) || required(email, true) || required(address, true)) {
      setError('form.required')
      return
    }
    if (!isBdMobile(phone)) {
      setError('form.invalidMobile')
      return
    }
    if (!isEmail(email)) {
      setError('form.invalidEmail')
      return
    }
    try {
      const result = await submitOrganization({ name, phone, email, address })
      setTicketId(result.ticketId)
    } catch (err) {
      setError('api')
      setApiError(normalizeError(err).message)
    }
  }

  return (
    <div className="container-page max-w-2xl py-10">
      <PageHeader title={t('pages.organizationTitle')} lead={t('pages.organizationLead')} />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={(event) => void onSubmit(event)}>
        {error && error !== 'api' ? <Alert tone="danger">{t(error)}</Alert> : null}
        {error === 'api' && apiError ? <Alert tone="danger">{apiError}</Alert> : null}
        {ticketId ? <Alert tone="success">{t('pages.ticket', { id: ticketId })}</Alert> : null}
        <FormField id="org-name" label={t('pages.organizationName')} required>
          <TextInput id="org-name" value={name} onChange={(e) => setName(e.target.value)} />
        </FormField>
        <FormField id="org-phone" label={t('form.phone')} required>
          <TextInput id="org-phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </FormField>
        <FormField id="org-email" label={t('form.email')} required>
          <TextInput id="org-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </FormField>
        <FormField id="org-address" label={t('pages.address')} required>
          <TextArea id="org-address" value={address} onChange={(e) => setAddress(e.target.value)} />
        </FormField>
        <Button type="submit">{t('actions.submit')}</Button>
      </form>
    </div>
  )
}
