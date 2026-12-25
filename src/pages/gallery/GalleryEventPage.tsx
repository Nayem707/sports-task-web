import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { useEventDetails } from '@/pages/events'
import { paths } from '@/shared/config/routes'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { formatDateRange } from '@/shared/lib/formatDate'
import { EmptyState, ErrorState, PageSkeleton } from '@/shared/ui/Feedback'
import { Icon } from '@/shared/ui/Icon'
import { Breadcrumb } from '@/shared/ui/PageHeader'
import { GalleryLightbox } from './components/GalleryLightbox'
import { filterGalleryItems, galleryCatalog } from './constants/galleryCatalog'

function GalleryPhotoButton({
  src,
  alt,
  label,
  className,
  onClick,
}: {
  src: string
  alt: string
  label: string
  className: string
  onClick: () => void
}) {
  return (
    <button type="button" aria-label={label} className="group relative block w-full overflow-hidden rounded-2xl" onClick={onClick}>
      <img src={src} alt={alt} className={className} />
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy/0 opacity-0 transition group-hover:bg-navy/45 group-hover:opacity-100 group-focus-visible:bg-navy/45 group-focus-visible:opacity-100">
        <Icon name="eye" className="h-8 w-8 text-white" />
      </span>
    </button>
  )
}

export default function GalleryEventPage() {
  const { eventId = '' } = useParams()
  const { locale, localize, t } = useLocale(['common'])
  const event = useEventDetails(eventId)
  const photos = filterGalleryItems(galleryCatalog, eventId, 'all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  useDocumentTitle(`${event.data ? localize(event.data.title) : t('nav.gallery')} | BKSP`)

  if (event.status === 'loading') return <PageSkeleton label={t('status.loading')} />
  if (event.status === 'error' || !event.data) {
    return (
      <div className="container-page py-10">
        <ErrorState
          title={t('feedback.errorTitle')}
          body={event.error?.message ?? t('feedback.errorBody')}
          retryLabel={t('actions.retry')}
          onRetry={event.reload}
        />
      </div>
    )
  }

  const item = event.data
  const cover = photos[0]

  return (
    <div className="container-page py-10">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: paths.home },
          { label: t('nav.gallery'), to: paths.gallery },
          { label: localize(item.title) },
        ]}
      />
      {cover ? (
        <GalleryPhotoButton
          src={cover.src}
          alt={localize(cover.caption)}
          label={t('pages.galleryView')}
          className="h-64 w-full object-cover md:h-80"
          onClick={() => setActiveIndex(0)}
        />
      ) : null}
      <p className="mt-5 text-sm text-muted">{formatDateRange(item.startDate, item.endDate, locale)}</p>
      <h1 className="mt-1 text-3xl font-bold text-navy">{localize(item.title)}</h1>
      <p className="mt-3 max-w-3xl text-muted">{localize(item.summary)}</p>
      <section className="mt-10">
        <h2 className="border-b border-line pb-2 text-2xl font-bold text-navy">{t('nav.gallery')}</h2>
        {photos.length === 0 ? (
          <div className="mt-4">
            <EmptyState title={t('feedback.emptyTitle')} body={t('feedback.emptyBody')} />
          </div>
        ) : (
          <ul className="mt-4 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {photos.map((photo, index) => (
              <li key={photo.id} className="mb-4 break-inside-avoid">
                <GalleryPhotoButton
                  src={photo.src}
                  alt={localize(photo.caption)}
                  label={`${t('pages.galleryView')} ${localize(photo.caption)}`}
                  className="w-full object-cover"
                  onClick={() => setActiveIndex(index)}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
      <GalleryLightbox
        items={photos}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  )
}
