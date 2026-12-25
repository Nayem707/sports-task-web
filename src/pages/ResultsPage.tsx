import { useState, type FormEvent } from 'react'
import { useLocale } from '../i18n/hooks/useLocale'
import { lookupResult, useResultList } from '../features/results/hooks/useResults'
import { normalizeError } from '../shared/api/errors'
import { formatDate } from '../shared/lib/dates'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Button } from '../shared/ui/Button'
import { Alert, Card, EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { FormField, TextInput } from '../shared/ui/FormField'
import { Icon, IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function ResultsPage() {
  const { locale, localize, t } = useLocale()
  const [q, setQ] = useState('')
  const results = useResultList(q)
  const [registrationNo, setRegistrationNo] = useState('')
  const [lookupError, setLookupError] = useState<string | null>(null)
  const [lookupHit, setLookupHit] = useState<string | null>(null)
  useDocumentTitle(`${t('nav.results')} | BKSP`)

  async function onLookup(event: FormEvent) {
    event.preventDefault()
    setLookupError(null)
    setLookupHit(null)
    try {
      const match = await lookupResult(registrationNo)
      setLookupHit(`${match.name} · ${match.registrationNo} · ${match.center}`)
    } catch (error) {
      setLookupError(normalizeError(error).message)
    }
  }

  return (
    <div className="container-page py-10">
      <PageHeader icon={<IconBadge name="results" />} title={t('nav.results')} lead={t('pages.resultsLead')} />
      <form className="mb-6 grid gap-3 rounded-2xl border border-line bg-white p-4 md:grid-cols-[1fr_auto]" onSubmit={onLookup}>
        <FormField id="reg-no" label={t('pages.registrationNumber')}>
          <TextInput id="reg-no" value={registrationNo} onChange={(e) => setRegistrationNo(e.target.value)} />
        </FormField>
        <div className="flex items-end">
          <Button type="submit">{t('actions.search')}</Button>
        </div>
        {lookupError ? (
          <div className="md:col-span-2">
            <Alert tone="danger">{lookupError}</Alert>
          </div>
        ) : null}
        {lookupHit ? (
          <div className="md:col-span-2">
            <Alert tone="success">{lookupHit}</Alert>
          </div>
        ) : null}
      </form>
      <FormField id="result-q" label={t('actions.search')}>
        <TextInput id="result-q" value={q} onChange={(e) => setQ(e.target.value)} />
      </FormField>
      <div className="mt-6 space-y-3">
        {results.status === 'loading' ? <PageSkeleton label={t('status.loading')} /> : null}
        {results.status === 'error' ? (
          <ErrorState title={t('feedback.errorTitle')} body={t('feedback.errorBody')} retryLabel={t('actions.retry')} onRetry={results.reload} />
        ) : null}
        {results.data?.items.length === 0 ? <EmptyState title={t('feedback.emptyTitle')} body={t('feedback.emptyBody')} /> : null}
        {results.data?.items.map((item) => (
          <Card key={item.id}>
            <div className="flex items-start gap-3">
              <IconBadge name="results" />
              <div className="min-w-0">
                <p className="flex items-center gap-2 text-sm text-muted">
                  <Icon name="events" className="h-4 w-4" />
                  {formatDate(item.publishedAt, locale)}
                </p>
                <h2 className="text-lg font-bold text-navy">{localize(item.eventTitle)}</h2>
                {item.sport ? <p>{localize(item.sport)}</p> : null}
                <a className="mt-2 inline-flex items-center gap-1 underline" href={item.documentUrl} download>
                  <Icon name="download" className="h-4 w-4" />
                  {t('actions.download')}
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
