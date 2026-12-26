import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { galleryCatalog } from '@/pages/gallery/constants/galleryCatalog'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const preview = galleryCatalog.slice(0, 7)

export function HomeGallery() {
  const { localize, t } = useLocale()

  return (
    <HomeSection
      id="gallery"
      title={t('home.galleryTitle')}
      icon="photo"
      tone="tint"
      action={
        <ButtonLink to={paths.gallery} variant="secondary">
          {t('home.viewGallery')}
          <Icon name="arrowRight" className="h-4 w-4" />
        </ButtonLink>
      }
    >
      <ul className="grid auto-rows-[10rem] grid-cols-2 gap-3 md:auto-rows-[12rem] md:grid-cols-4">
        {preview.map((item, index) => (
          <li key={item.id} className={index === 0 ? 'col-span-2 row-span-2' : undefined}>
            <Link
              to={paths.galleryEvent(item.eventId)}
              className="group relative block h-full overflow-hidden rounded-2xl no-underline"
            >
              <img
                src={item.src}
                alt={localize(item.caption)}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-primary-dark/80 px-3 py-2 text-sm font-semibold text-white">
                <Icon name="photo" className="h-4 w-4 shrink-0" />
                {localize(item.caption)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </HomeSection>
  )
}
