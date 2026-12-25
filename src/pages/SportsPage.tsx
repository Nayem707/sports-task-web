import { useLocale } from '../app/providers/LocaleProvider'
import { sportsCatalog } from '../shared/config/sports'
import { sportIcon } from '../shared/config/sportIcons'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Card } from '../shared/ui/Feedback'
import { IconBadge } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function SportsPage() {
  const { locale, localize, tx } = useLocale()
  useDocumentTitle(`${tx('sports')} | BKSP`)
  return (
    <div className="container-page py-10">
      <PageHeader
        icon={<IconBadge name="sport" />}
        title={tx('sports')}
        lead={
          locale === 'bn'
            ? 'বিকেএসপিতে বিজ্ঞানভিত্তিক প্রশিক্ষণপ্রাপ্ত প্রধান ক্রীড়া বিভাগসমূহ।'
            : 'Core sports disciplines trained at BKSP with science-based methods.'
        }
      />
      <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
        {sportsCatalog.map((sport) => {
          const SportIcon = sportIcon(sport.id)
          return (
            <li key={sport.id}>
              <Card>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                    <SportIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-bold text-navy">{localize(sport.name)}</h2>
                </div>
              </Card>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
