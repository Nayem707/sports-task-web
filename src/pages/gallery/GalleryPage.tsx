import { useLocale } from '@/i18n/hooks/useLocale'
import { useEventList } from '@/pages/events'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import type { EventSummary } from '@/shared/types/event.types'
import { EmptyState, ErrorState, Skeleton } from '@/shared/ui/Feedback'
import { IconBadge } from '@/shared/ui/Icon'
import { PageHero } from '@/shared/ui/PageHero'
import { GalleryEventCard } from './components/GalleryEventCard'
import { filterGalleryItems, galleryCatalog, splitGalleryEvents } from './constants/galleryCatalog'

function EventGrid({ events }: { events: EventSummary[] }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <li key={event.id} className="h-full">
          <GalleryEventCard event={event} cover={filterGalleryItems(galleryCatalog, event.id, 'all')[0]?.src} />
        </li>
      ))}
    </ul>
  )
}

export default function GalleryPage() {
  const { t } = useLocale()
  const events = useEventList({})
  const { latest, old } = splitGalleryEvents(events.data?.items ?? [])
  useDocumentTitle(`${t('nav.gallery')} | BKSP`)

  return (
    <>
      <PageHero
        icon={<IconBadge name="photo" />}
        title={t('nav.gallery')}
        lead={t('pages.galleryLead')}
        image="/images/hero01.jpeg"
      />
      <div className="container-page py-10">
        {events.status === 'loading' ? (
          <div role="status" aria-label={t('status.loading')}>
            <Skeleton className="h-40" />
          </div>
        ) : null}
        {events.status === 'error' ? (
          <ErrorState
            title={t('feedback.errorTitle')}
            body={events.error?.message ?? t('feedback.errorBody')}
            retryLabel={t('actions.retry')}
            onRetry={events.reload}
          />
        ) : null}
        {events.status === 'success' ? (
          latest.length === 0 && old.length === 0 ? (
            <EmptyState title={t('feedback.emptyTitle')} body={t('feedback.emptyBody')} />
          ) : (
            <div className="space-y-10">
              {latest.length > 0 ? (
                <section>
                  <h2 className="mb-4 text-2xl font-bold text-navy">{t('pages.galleryLatest')}</h2>
                  <EventGrid events={latest} />
                </section>
              ) : null}
              {old.length > 0 ? (
                <section>
                  <h2 className="mb-4 text-2xl font-bold text-navy">{t('pages.galleryOld')}</h2>
                  <EventGrid events={old} />
                </section>
              ) : null}
            </div>
          )
        ) : null}
      </div>
    </>
  )
}
