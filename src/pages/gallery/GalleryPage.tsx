import { useMemo, useState } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { EmptyState } from '@/shared/ui/Feedback'
import { FormField, SelectInput } from '@/shared/ui/FormField'
import { Icon, IconBadge } from '@/shared/ui/Icon'
import { PageHeader } from '@/shared/ui/PageHeader'
import { GalleryLightbox } from './components/GalleryLightbox'
import { filterGalleryItems, galleryCatalog, galleryEvents } from './constants/galleryCatalog'

export default function GalleryPage() {
  const { localize, t } = useLocale(['events', 'common'])
  const [eventId, setEventId] = useState('all')
  const [category, setCategory] = useState('all')
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const items = useMemo(() => filterGalleryItems(galleryCatalog, eventId, category), [category, eventId])
  useDocumentTitle(`${t('nav.gallery', { ns: 'common' })} | BKSP`)

  return (
    <div className="container-page py-10">
      <PageHeader
        icon={<IconBadge name="photo" />}
        title={t('nav.gallery', { ns: 'common' })}
        lead={t('pages.galleryLead', { ns: 'common' })}
      />
      <form
        className="mb-6 grid gap-4 rounded-2xl border border-line bg-white p-4 md:grid-cols-2"
        onSubmit={(event) => event.preventDefault()}
      >
        <FormField id="gallery-event" label={t('nav.events', { ns: 'common' })}>
          <SelectInput
            id="gallery-event"
            value={eventId}
            onChange={(event) => {
              setEventId(event.target.value)
              setActiveIndex(null)
            }}
          >
            <option value="all">{t('actions.all', { ns: 'common' })}</option>
            {galleryEvents.map((item) => (
              <option key={item.eventId} value={item.eventId}>
                {localize(item.eventTitle)}
              </option>
            ))}
          </SelectInput>
        </FormField>
        <FormField id="gallery-category" label={t('category')}>
          <SelectInput
            id="gallery-category"
            value={category}
            onChange={(event) => {
              setCategory(event.target.value)
              setActiveIndex(null)
            }}
          >
            <option value="all">{t('actions.all', { ns: 'common' })}</option>
            <option value="admission">{t('categories.admission')}</option>
            <option value="course">{t('categories.course')}</option>
            <option value="camp">{t('categories.camp')}</option>
            <option value="academic">{t('categories.academic')}</option>
          </SelectInput>
        </FormField>
      </form>
      <p className="mb-4 text-sm text-muted">{t('pages.galleryCount', { ns: 'common', count: items.length })}</p>
      {items.length === 0 ? (
        <EmptyState title={t('feedback.emptyTitle', { ns: 'common' })} body={t('feedback.emptyBody', { ns: 'common' })} />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                className="group w-full overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:shadow-lg"
                onClick={() => setActiveIndex(index)}
              >
                <span className="relative block overflow-hidden">
                  <img
                    src={item.src}
                    alt=""
                    className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-navy/70 px-2.5 py-1 text-xs font-semibold text-white">
                    <Icon name="eye" className="h-3.5 w-3.5" />
                    {t('pages.galleryOpen', { ns: 'common' })}
                  </span>
                </span>
                <span className="block p-4">
                  <span className="text-xs font-bold uppercase tracking-wide text-primary">{localize(item.eventTitle)}</span>
                  <span className="mt-1 block text-lg font-bold text-navy">{localize(item.caption)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <GalleryLightbox
        items={items}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onIndexChange={setActiveIndex}
      />
    </div>
  )
}
