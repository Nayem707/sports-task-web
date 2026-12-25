import { useMemo, useState } from 'react'
import { useLocale } from '../i18n/hooks/useLocale'
import { EventCard } from '../features/events/components/EventCard'
import { useEventList } from '../features/events/hooks/useEvents'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { FormField, SelectInput, TextInput } from '../shared/ui/FormField'
import { IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function EventsPage() {
  const { t } = useLocale(['events', 'common'])
  useDocumentTitle(`${t('nav.events', { ns: 'common' })} | BKSP`)
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [q, setQ] = useState('')
  const query = useMemo(() => ({ status, category, q }), [status, category, q])
  const events = useEventList(query)

  return (
    <div className="container-page py-10">
      <PageHeader icon={<IconBadge name="events" />} title={t('nav.events', { ns: 'common' })} lead={t('lead')} />
      <form className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-4 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <FormField id="event-q" label={t('actions.search', { ns: 'common' })}>
          <TextInput id="event-q" value={q} onChange={(e) => setQ(e.target.value)} />
        </FormField>
        <FormField id="event-status" label={t('actions.filter', { ns: 'common' })}>
          <SelectInput id="event-status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">{t('actions.all', { ns: 'common' })}</option>
            <option value="running">{t('status.running', { ns: 'common' })}</option>
            <option value="upcoming">{t('status.upcoming', { ns: 'common' })}</option>
            <option value="closed">{t('status.closed', { ns: 'common' })}</option>
          </SelectInput>
        </FormField>
        <FormField id="event-category" label={t('category')}>
          <SelectInput id="event-category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">{t('actions.all', { ns: 'common' })}</option>
            <option value="admission">{t('categories.admission')}</option>
            <option value="course">{t('categories.course')}</option>
            <option value="camp">{t('categories.camp')}</option>
            <option value="academic">{t('categories.academic')}</option>
          </SelectInput>
        </FormField>
      </form>
      {events.status === 'loading' ? <PageSkeleton label={t('status.loading', { ns: 'common' })} /> : null}
      {events.status === 'error' ? (
        <ErrorState
          title={t('feedback.errorTitle', { ns: 'common' })}
          body={t('feedback.errorBody', { ns: 'common' })}
          retryLabel={t('actions.retry', { ns: 'common' })}
          onRetry={events.reload}
        />
      ) : null}
      {events.data?.items.length === 0 ? (
        <EmptyState title={t('feedback.emptyTitle', { ns: 'common' })} body={t('feedback.emptyBody', { ns: 'common' })} />
      ) : null}
      <div className="grid gap-4 md:grid-cols-2">
        {events.data?.items.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}
