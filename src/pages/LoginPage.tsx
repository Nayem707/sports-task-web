import { useLocale } from '../app/providers/LocaleProvider'
import { useLoginForm } from '../features/auth/hooks/useLoginForm'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert } from '../shared/ui/Feedback'
import { ErrorSummary } from '../shared/ui/ErrorSummary'
import { FormField, TextInput } from '../shared/ui/FormField'
import { PageHeader } from '../shared/ui/PageHeader'

export default function LoginPage() {
  const { locale, tx } = useLocale()
  const form = useLoginForm()
  useDocumentTitle(`${tx('login')} | BKSP`)
  const errors = [
    form.errors.userId ? { id: 'userId', message: form.errors.userId } : null,
    form.errors.password ? { id: 'password', message: form.errors.password } : null,
  ].filter((item): item is { id: string; message: string } => Boolean(item))

  return (
    <div className="container-page max-w-lg py-10">
      <PageHeader
        title={tx('login')}
        lead={
          locale === 'bn'
            ? 'শিক্ষার্থী আইডি যেমন ADP-2025-0142 ব্যবহার করুন। ডেমো পাসওয়ার্ড: bksp-demo'
            : 'Use a student ID such as ADP-2025-0142. Demo password: bksp-demo'
        }
      />
      <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={form.onSubmit} noValidate>
        <ErrorSummary title={tx('errorSummary')} errors={errors} />
        {form.submitError ? <Alert tone="danger">{form.submitError}</Alert> : null}
        <FormField id="userId" label={locale === 'bn' ? 'ইউজার আইডি' : 'User ID'} required error={form.errors.userId}>
          <TextInput id="userId" value={form.userId} autoComplete="username" invalid={Boolean(form.errors.userId)} onChange={(e) => form.setUserId(e.target.value)} />
        </FormField>
        <FormField id="password" label={locale === 'bn' ? 'পাসওয়ার্ড' : 'Password'} required error={form.errors.password}>
          <TextInput id="password" type="password" value={form.password} autoComplete="current-password" invalid={Boolean(form.errors.password)} onChange={(e) => form.setPassword(e.target.value)} />
        </FormField>
        <Button type="submit" disabled={form.submitting}>
          {form.submitting ? tx('loading') : tx('login')}
        </Button>
      </form>
    </div>
  )
}
