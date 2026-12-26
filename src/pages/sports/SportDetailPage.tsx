import { useParams } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { SportMark } from '@/shared/config/sportIcons'
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle'
import { ButtonLink } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Feedback'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { Breadcrumb, PageHeader } from '@/shared/ui/PageHeader'
import { findSport } from './constants/sportsCatalog'

function formatNumber(value: number, bangla: boolean) {
  return new Intl.NumberFormat(bangla ? 'bn-BD' : 'en-GB', { useGrouping: false }).format(value)
}

const facts: Array<{ key: 'admissionClass' | 'height' | 'age' | 'weight'; icon: IconName }> = [
  { key: 'admissionClass', icon: 'school' },
  { key: 'height', icon: 'target' },
  { key: 'age', icon: 'calendar' },
  { key: 'weight', icon: 'sport' },
]

const classLabel = {
  2: 'pages.sportClass.2',
  3: 'pages.sportClass.3',
  4: 'pages.sportClass.4',
  5: 'pages.sportClass.5',
  6: 'pages.sportClass.6',
  7: 'pages.sportClass.7',
  8: 'pages.sportClass.8',
  9: 'pages.sportClass.9',
} as const

export default function SportDetailPage() {
  const { sportId = '' } = useParams()
  const { isBn, localize, t } = useLocale()
  const sport = findSport(sportId)
  useDocumentTitle(`${sport ? localize(sport.name) : t('nav.sportsTraining')} | BKSP`)

  if (!sport) {
    return (
      <div className="container-page py-10">
        <PageHeader title={t('feedback.notFoundTitle')} lead={t('pages.sportMissing')} />
        <ButtonLink to={paths.sports}>{t('pages.allSports')}</ButtonLink>
      </div>
    )
  }

  const name = localize(sport.name)
  const values = {
    admissionClass: sport.admissionClasses.map((item) => t(classLabel[item as keyof typeof classLabel])).join(', '),
    height: `${formatNumber(sport.heightFeet, isBn)}' ${formatNumber(sport.heightInches, isBn)}"`,
    age: `${formatNumber(sport.ageFrom, isBn)} - ${formatNumber(sport.ageTo, isBn)}`,
    weight: t('pages.weightValue', { value: formatNumber(sport.weightKg, isBn) }),
  }

  return (
    <div className="container-page py-10">
      <Breadcrumb
        items={[
          { label: t('nav.home'), to: paths.home },
          { label: t('nav.sportsTraining'), to: paths.sports },
          { label: name },
        ]}
      />
      <PageHeader
        icon={
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
            <SportMark id={sport.id} className="h-5 w-5" />
          </span>
        }
        title={name}
        lead={t('pages.sportLead')}
        actions={<ButtonLink to={paths.sports} variant="secondary">{t('pages.allSports')}</ButtonLink>}
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <img src={sport.photo} alt={t('pages.sportPhoto', { name })} className="mx-auto h-72 w-full object-contain p-4 md:h-96" />
        </figure>
        <dl className="grid gap-3">
          {facts.map((fact) => (
            <Card key={fact.key}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon name={fact.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm font-semibold text-muted">{t(`pages.${fact.key}`)}</dt>
                  <dd className="mt-1 text-lg font-bold text-navy">{values[fact.key]}</dd>
                </div>
              </div>
            </Card>
          ))}
        </dl>
      </div>
    </div>
  )
}
