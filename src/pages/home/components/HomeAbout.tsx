import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

export function HomeAbout() {
  const { t } = useLocale(['common', 'about'])

  return (
    <HomeSection
      id="about"
      title={t('home.aboutTitle')}
      lead={t('intro', { ns: 'about' })}
      action={
        <ButtonLink to={paths.about} variant="secondary">
          {t('home.readMore')}
          <Icon name="arrowRight" className="h-4 w-4" />
        </ButtonLink>
      }
    >
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-bold text-navy">{t('vision.title', { ns: 'about' })}</h3>
          <p className="mt-2 text-muted">{t('vision.body', { ns: 'about' })}</p>
        </article>
        <article className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <h3 className="text-lg font-bold text-navy">{t('mission.title', { ns: 'about' })}</h3>
          <p className="mt-2 text-muted">{t('mission.body', { ns: 'about' })}</p>
        </article>
      </div>
    </HomeSection>
  )
}
