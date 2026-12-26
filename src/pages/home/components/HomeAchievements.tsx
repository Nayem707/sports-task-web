import { useLocale } from '@/i18n/hooks/useLocale'
import { galleryCatalog } from '@/pages/gallery/constants/galleryCatalog'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const awardPhoto = galleryCatalog.find((item) => item.id === 'bsports-award')

export function HomeAchievements() {
  const { localize, t } = useLocale(['common', 'about'])
  const milestones = [
    {
      year: t('timeline.foundation.year', { ns: 'about' }),
      title: t('timeline.foundation.title', { ns: 'about' }),
      body: t('timeline.foundation.body', { ns: 'about' }),
    },
    {
      year: t('timeline.growth.year', { ns: 'about' }),
      title: t('timeline.growth.title', { ns: 'about' }),
      body: t('timeline.growth.body', { ns: 'about' }),
    },
    {
      year: t('timeline.today.year', { ns: 'about' }),
      title: t('timeline.today.title', { ns: 'about' }),
      body: t('timeline.today.body', { ns: 'about' }),
    },
  ]

  return (
    <HomeSection id="achievements" title={t('home.achievementsTitle')} lead={t('home.achievementsLead')} icon="star">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-base leading-relaxed text-muted">{t('home.functionsBody')}</p>
          <ol className="mt-6 space-y-4">
            {milestones.map((item) => (
              <li key={item.title} className="rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
                <p className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <Icon name="calendar" className="h-4 w-4" />
                  {item.year}
                </p>
                <h3 className="mt-1 text-lg font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-4">
          {awardPhoto ? (
            <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
              <img
                src={awardPhoto.src}
                alt={localize(awardPhoto.caption)}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover"
              />
              <figcaption className="p-4 text-sm text-muted">{localize(awardPhoto.caption)}</figcaption>
            </figure>
          ) : null}
          <article className="flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)]">
            <img
              src="/images/director-general.png"
              alt={t('home.directorName')}
              width={450}
              height={570}
              loading="lazy"
              decoding="async"
              className="h-28 w-20 shrink-0 rounded-xl object-cover object-top"
            />
            <div>
              <p className="text-sm font-semibold text-primary">{t('director.title', { ns: 'about' })}</p>
              <h3 className="mt-1 text-lg font-bold text-navy">{t('director.name', { ns: 'about' })}</h3>
              <p className="mt-2 text-sm text-muted">{t('director.body', { ns: 'about' })}</p>
            </div>
          </article>
        </div>
      </div>
    </HomeSection>
  )
}
