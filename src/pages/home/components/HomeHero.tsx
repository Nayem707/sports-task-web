import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { ButtonLink } from '@/shared/ui/Button'
import { Card } from '@/shared/ui/Feedback'
import { Icon } from '@/shared/ui/Icon'

export function HomeHero() {
  const { t } = useLocale()

  return (
    <section className="bg-primary text-white">
      <div className="container-page grid gap-8 py-14 md:grid-cols-[1.4fr_0.8fr] md:items-center">
        <div>
          <p className="text-gold">{t('site.tagline')}</p>
          <h1 className="mt-3 text-3xl font-bold sm:text-4xl md:text-5xl">{t('home.heroTitle')}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/90">{t('home.heroLead')}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink to={paths.event('admission-2027')} size="lg" className="w-full sm:w-auto">
              <Icon name="apply" />
              {t('home.admissionCta')}
            </ButtonLink>
            <ButtonLink
              to={paths.login}
              variant="ghost"
              size="lg"
              className="w-full border-white text-white hover:bg-white/10 sm:w-auto"
            >
              <Icon name="login" />
              {t('home.studentLoginCta')}
            </ButtonLink>
          </div>
        </div>
        <Card className="bg-white text-ink">
          <h2 className="text-lg font-bold text-navy">{t('home.directorTitle')}</h2>
          <p className="mt-2">{t('home.directorName')}</p>
          <p className="mt-4 text-sm text-muted">{t('site.fraudWarning')}</p>
        </Card>
      </div>
    </section>
  )
}
