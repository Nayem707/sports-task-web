import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { sportsCatalog } from './constants/sportsCatalog'
import { SportMark } from '@/shared/config/sportIcons'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'

import { IconBadge } from '@/shared/ui/Icon'
import { PageHero } from '@/shared/ui/PageHero'

export default function SportsPage() {
  const { localize, t } = useLocale()
  useDocumentTitle(`${t('nav.sportsTraining')} | BKSP`)
  return (
    <>
    <PageHero icon={<IconBadge name="sport" />} title={t('nav.sportsTraining')} lead={t('pages.sportsLead')} image="/images/hero03.jpeg" />
    <div className="container-page py-10">
      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {sportsCatalog.map((sport) => {
          return (
            <li key={sport.id}>
              <Link
                to={paths.sport(sport.id)}
                className="flex items-center gap-3 rounded-2xl border border-line bg-white p-5 no-underline shadow-[var(--shadow-card)] transition hover:border-primary/40 hover:shadow-lg"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <SportMark id={sport.id} className="h-5 w-5" />
                </span>
                <h2 className="font-bold text-navy">{localize(sport.name)}</h2>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  </>
  )
}
