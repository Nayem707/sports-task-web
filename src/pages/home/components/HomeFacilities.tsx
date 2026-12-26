import { useLocale } from '@/i18n/hooks/useLocale'
import { galleryCatalog } from '@/pages/gallery/constants/galleryCatalog'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const facilityPhotos = [
  galleryCatalog.find((item) => item.id === 'camp-ground'),
  galleryCatalog.find((item) => item.id === 'admission-pavilion'),
  galleryCatalog.find((item) => item.id === 'honours-campus'),
].filter((item) => item !== undefined)

export function HomeFacilities() {
  const { localize, t } = useLocale(['common', 'about'])
  const facilities = [
    t('facilities.grounds', { ns: 'about' }),
    t('facilities.gym', { ns: 'about' }),
    t('facilities.hostels', { ns: 'about' }),
    t('facilities.academic', { ns: 'about' }),
    t('facilities.medical', { ns: 'about' }),
    t('facilities.canteen', { ns: 'about' }),
  ]

  return (
    <HomeSection id="facilities" title={t('home.facilitiesTitle')} icon="location" tone="tint">
      <ul className="mb-6 grid gap-4 md:grid-cols-3">
        {facilityPhotos.map((photo) => (
          <li key={photo.id} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
            <img
              src={photo.src}
              alt={localize(photo.caption)}
              width={800}
              height={520}
              loading="lazy"
              decoding="async"
              className="h-44 w-full object-cover"
            />
            <p className="p-4 text-sm font-semibold text-navy">{localize(photo.caption)}</p>
          </li>
        ))}
      </ul>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {facilities.map((facility) => (
          <li key={facility} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-4 shadow-[var(--shadow-card)]">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon name="check" className="h-5 w-5" />
            </span>
            <span className="font-semibold text-navy">{facility}</span>
          </li>
        ))}
      </ul>
    </HomeSection>
  )
}
