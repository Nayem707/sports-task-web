import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { cn } from '@/shared/lib/cn'
import { formatDateRange } from '@/shared/lib/formatDate'
import type { EventSummary } from '@/shared/types/event.types'
import { Icon } from '@/shared/ui/Icon'

export function GalleryEventCard({ event, cover }: { event: EventSummary; cover?: string }) {
  const { locale, localize, t } = useLocale(['common'])

  const title = localize(event.title)
  const summary = localize(event.summary)
  const dateLabel = formatDateRange(event.startDate, event.endDate, locale)

  return (
    <Link
      to={paths.galleryEvent(event.id)}
      aria-label={title}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white',
        'shadow-[var(--shadow-card)] transition-all duration-300',
        'hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
      )}
    >
      {/* Image / placeholder */}
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-soft">
        {cover ? (
          <>
            <img
              src={cover}
              alt=""
              loading="lazy"
              decoding="async"
              className={cn(
                'h-full w-full object-cover transition-transform duration-500 ease-out',
                'group-hover:scale-105 group-focus-visible:scale-105',
                'motion-reduce:transition-none motion-reduce:group-hover:scale-100',
              )}
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 via-navy-soft to-navy/20 text-primary/50"
            aria-hidden="true"
          >
            <Icon name="photo" className="h-10 w-10" />
          </div>
        )}

        {/* Date pill — bottom-left */}
        {dateLabel ? (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Icon name="calendar" className="h-3.5 w-3.5" aria-hidden="true" />
            {dateLabel}
          </span>
        ) : null}

        {/* Gallery badge — top-right */}
        <span
          className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-navy shadow-sm backdrop-blur-sm"
          aria-hidden="true"
        >
          <Icon name="photo" className="h-3 w-3 text-primary" />
          {t('nav.gallery', { defaultValue: 'Gallery' })}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 min-h-[2lh] text-lg font-bold leading-snug text-navy transition-colors group-hover:text-primary">
          {title}
        </h3>

        {summary ? (
          <p className="mt-2 line-clamp-2 min-h-[2lh] text-sm leading-relaxed text-muted">{summary}</p>
        ) : null}

        {/* Action row */}
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <span className="text-sm font-semibold text-primary">
            {t('pages.galleryView', { defaultValue: 'View gallery' })}
          </span>
          <span
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300',
              'group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white',
              'group-focus-visible:bg-primary group-focus-visible:text-white',
            )}
            aria-hidden="true"
          >
            <Icon name="arrowRight" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}