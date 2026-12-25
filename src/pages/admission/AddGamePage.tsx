import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { addApplicationSports, lookupApplication } from './services/applicationsService'
import { useEventDetails } from '@/pages/events'
import { normalizeError } from '@/shared/api/errors'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { Button } from '@/shared/ui/Button'
import { Alert, ErrorState, PageSkeleton } from '@/shared/ui/Feedback'
import { FormField, TextInput } from '@/shared/ui/FormField'
import { PageHeader } from '@/shared/ui/PageHeader'
import type { ApplicationRecord } from '@/shared/types/application.types'

function AddGameSports({ record }: { record: ApplicationRecord }) {
  const { localize, t } = useLocale(['admission', 'common'])
  const navigate = useNavigate()
  const event = useEventDetails(record.eventId)
  const [selected, setSelected] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  if (event.status === 'loading') return <PageSkeleton label={t('status.loading', { ns: 'common' })} />
  if (event.status === 'error' || !event.data) {
    return (
      <ErrorState
        title={t('feedback.errorTitle', { ns: 'common' })}
        body={event.error?.message ?? t('feedback.errorBody', { ns: 'common' })}
        retryLabel={t('actions.retry', { ns: 'common' })}
        onRetry={event.reload}
      />
    )
  }

  const current = new Set(record.applicant.sportIds)
  const available = event.data.sports.filter((sport) => !current.has(sport.id))

  async function onSubmit(formEvent: FormEvent) {
    formEvent.preventDefault()
    if (selected.length === 0) {
      setError(t('addGame.pick'))
      return
    }
    setSaving(true)
    setError(null)
    try {
      const updated = await addApplicationSports(record.id, record.applicant.birthRegistration, selected)
      navigate(updated.status === 'payment_pending' ? paths.payment(updated.id) : paths.applicationCopy(updated.id))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={(formEvent) => void onSubmit(formEvent)}>
      {error ? <Alert tone="danger">{error}</Alert> : null}
      {!event.data.canApply ? <Alert tone="warning">{t('closed')}</Alert> : null}
      <div>
        <p className="font-semibold text-navy">{t('addGame.current')}</p>
        <p className="mt-1 text-sm text-muted">
          {event.data.sports
            .filter((sport) => current.has(sport.id))
            .map((sport) => localize(sport.name))
            .join(', ') || '—'}
        </p>
      </div>
      {available.length === 0 ? <Alert tone="info">{t('addGame.none')}</Alert> : null}
      <fieldset className="space-y-2" disabled={!event.data.canApply || available.length === 0}>
        <legend className="font-semibold text-navy">{t('addGame.add')}</legend>
        {available.map((sport) => (
          <label key={sport.id} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selected.includes(sport.id)}
              onChange={(change) =>
                setSelected((ids) =>
                  change.target.checked ? [...ids, sport.id] : ids.filter((id) => id !== sport.id),
                )
              }
            />
            {localize(sport.name)}
          </label>
        ))}
      </fieldset>
      <Button type="submit" disabled={saving || !event.data.canApply || available.length === 0}>
        {saving ? t('status.loading', { ns: 'common' }) : t('actions.continue', { ns: 'common' })}
      </Button>
    </form>
  )
}

export default function AddGamePage() {
  const { t } = useLocale(['admission', 'common'])
  useDocumentTitle(`${t('nav.addNewGame', { ns: 'common' })} | BKSP`)
  const [applicationId, setApplicationId] = useState('')
  const [birthRegistration, setBirthRegistration] = useState('')
  const [record, setRecord] = useState<ApplicationRecord | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onLookup(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      setRecord(await lookupApplication(applicationId, birthRegistration))
    } catch (err) {
      setError(normalizeError(err).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container-page max-w-xl py-10">
      <PageHeader title={t('addGame.title')} lead={t('addGame.lead')} />
      {record ? (
        <AddGameSports record={record} />
      ) : (
        <form className="space-y-4 rounded-2xl border border-line bg-white p-5" onSubmit={(event) => void onLookup(event)}>
          {error ? <Alert tone="danger">{error}</Alert> : null}
          <FormField id="add-game-applicationId" label={t('lookup.applicationId')} required>
            <TextInput
              id="add-game-applicationId"
              value={applicationId}
              onChange={(e) => setApplicationId(e.target.value)}
              required
            />
          </FormField>
          <FormField id="add-game-birthRegistration" label={t('fields.birthRegistration')} required>
            <TextInput
              id="add-game-birthRegistration"
              value={birthRegistration}
              onChange={(e) => setBirthRegistration(e.target.value)}
              required
            />
          </FormField>
          <Button type="submit" disabled={loading}>
            {loading ? t('status.loading', { ns: 'common' }) : t('actions.continue', { ns: 'common' })}
          </Button>
        </form>
      )}
    </div>
  )
}
