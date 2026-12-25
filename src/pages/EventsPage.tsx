import { useMemo, useState } from 'react'
import { useLocale } from '../app/providers/LocaleProvider'
import { EventCard } from '../features/events/components/EventCard'
import { useEventList } from '../features/events/hooks/useEvents'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { EmptyState, ErrorState, PageSkeleton } from '../shared/ui/Feedback'
import { FormField, SelectInput, TextInput } from '../shared/ui/FormField'
import { IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function EventsPage() {
  const { locale, tx } = useLocale()
  useDocumentTitle(`${tx('events')} | BKSP`)
  const [status, setStatus] = useState('all')
  const [category, setCategory] = useState('all')
  const [q, setQ] = useState('')
  const query = useMemo(() => ({ status, category, q }), [status, category, q])
  const events = useEventList(query)

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={<IconBadge name="events" />}
        title={tx('events')}
        lead={
          locale === 'bn'
            ? 'চলমান, আসন্ন ও সমাপ্ত ভর্তি/প্রশিক্ষণ কার্যক্রম।'
            : 'Running, upcoming, and closed admission and training programmes.'
        }
      />
      <form className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-4 md:grid-cols-3" onSubmit={(e) => e.preventDefault()}>
        <FormField id="event-q" label={tx('search')}>
          <TextInput id="event-q" value={q} onChange={(e) => setQ(e.target.value)} />
        </FormField>
        <FormField id="event-status" label={tx('filter')}>
          <SelectInput id="event-status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="all">{tx('all')}</option>
            <option value="running">{tx('statusRunning')}</option>
            <option value="upcoming">{tx('statusUpcoming')}</option>
            <option value="closed">{tx('statusClosed')}</option>
          </SelectInput>
        </FormField>
        <FormField id="event-category" label={locale === 'bn' ? 'ধরন' : 'Category'}>
          <SelectInput id="event-category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">{tx('all')}</option>
            <option value="admission">{locale === 'bn' ? 'ভর্তি' : 'Admission'}</option>
            <option value="course">{locale === 'bn' ? 'কোর্স' : 'Course'}</option>
            <option value="camp">{locale === 'bn' ? 'ক্যাম্প' : 'Camp'}</option>
            <option value="academic">{locale === 'bn' ? 'একাডেমিক' : 'Academic'}</option>
          </SelectInput>
        </FormField>
      </form>
      {events.status === 'loading' ? <PageSkeleton label={tx('loading')} /> : null}
      {events.status === 'error' ? (
        <ErrorState title={tx('errorTitle')} body={tx('errorBody')} retryLabel={tx('retry')} onRetry={events.reload} />
      ) : null}
      {events.data?.items.length === 0 ? <EmptyState title={tx('emptyTitle')} body={tx('emptyBody')} /> : null}
      <div className="grid gap-4 md:grid-cols-2">
        {events.data?.items.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}
