import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { findSport } from '@/pages/sports/constants/sportsCatalog'
import { SportMark } from '@/shared/config/sportIcons'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { homeSportGroups } from '../constants/homeSports'
import { HomeSection } from './HomeSection'

export function HomeSports() {
  const { localize, t } = useLocale(['common', 'about'])

  return (
    <HomeSection
      id="sports"
      title={t('home.sportsTitle')}
      lead={t('home.sportsLead')}
      icon="sport"
      tone="tint"
      action={
        <ButtonLink to={paths.sports} variant="secondary">
          {t('home.viewAllSports')}
          <Icon name="arrowRight" className="h-4 w-4" />
        </ButtonLink>
      }
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {homeSportGroups.map((group) => (
          <li key={group.key} className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
            <img src={group.image} alt="" width={800} height={480} loading="lazy" decoding="async" className="h-40 w-full object-cover" />
            <div className="p-5">
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
                <Icon name="sport" className="h-5 w-5 text-primary" />
                {t(`home.${group.key}`)}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.ids.map((id) => {
                  const sport = findSport(id)
                  if (!sport) return null
                  return (
                    <li key={id}>
                      <Link
                        to={paths.sport(id)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-semibold text-primary no-underline hover:bg-primary hover:text-white"
                      >
                        <SportMark id={id} className="h-3.5 w-3.5" />
                        {localize(sport.name)}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          </li>
        ))}
        <li className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <img
            src="/images/gallery/coaches-cricket.jpg"
            alt=""
            width={800}
            height={480}
            loading="lazy"
            decoding="async"
            className="h-40 w-full object-cover"
          />
          <div className="p-5">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
              <Icon name="school" className="h-5 w-5 text-primary" />
              {t('home.coachesTraining')}
            </h3>
            <p className="mt-2 text-sm text-muted">{t('programs.courses.body', { ns: 'about' })}</p>
            <Link to={paths.event('coaches-course-2026')} className="mt-4 inline-flex items-center gap-2 font-semibold no-underline hover:underline">
              {t('home.viewDetails')}
              <Icon name="chevronRight" className="h-4 w-4" />
            </Link>
          </div>
        </li>
      </ul>
    </HomeSection>
  )
}
