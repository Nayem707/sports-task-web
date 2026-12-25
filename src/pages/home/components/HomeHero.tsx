import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'

/**
 * Home page hero.
 *
 * Required assets (place in /public):
 *   /assets/images/hero-bg.jpg   — 1920–2560px wide, dark/moody sports facility photo
 *   /assets/images/hero-bg.webp  — same image, WebP, ~150–250 KB
 *
 * For best LCP, preload the WebP in index.html:
 *   <link rel="preload" as="image" href="/assets/images/hero-bg.webp" type="image/webp" />
 */
export function HomeHero() {
  const { t } = useLocale()

  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      {/* Background image + readability overlays */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <picture>
          <source srcSet="/images/hero-bg.png" type="image/webp" />
          <img
            src="/images/hero-bg.png"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        {/* Horizontal fade — dark behind text, lighter on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30 md:to-navy/10" />
        {/* Vertical fade — anchors the bottom edge */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
      </div>

      <div className="container-page grid gap-10 py-16 sm:py-20 md:grid-cols-[1.35fr_0.65fr] md:items-center md:gap-12 md:py-24 lg:py-28">
        {/* Content */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-sm">
            <Icon name="star" className="h-3.5 w-3.5" />
            {t('site.tagline')}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            {t('home.heroTitle')}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">
            {t('home.heroLead')}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink
              to={paths.event('admission-2027')}
              size="lg"
              className="w-full justify-center shadow-lg shadow-black/25 sm:w-auto"
            >
              <Icon name="apply" />
              {t('home.admissionCta')}
            </ButtonLink>
            <ButtonLink
              to={paths.login}
              variant="ghost"
              size="lg"
              className="w-full justify-center border-white/40 bg-white/5 text-white backdrop-blur-sm hover:bg-white/15 sm:w-auto"
            >
              <Icon name="login" />
              {t('home.studentLoginCta')}
            </ButtonLink>
          </div>

          {/* Trust strip */}
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <StatItem label={t('home.heroStatEst', { defaultValue: 'Est.' })} value="1986" />
            <StatItem label={t('home.heroStatDisciplines', { defaultValue: 'Disciplines' })} value="8+" />
            <StatItem label={t('home.heroStatLevel', { defaultValue: 'Level' })} value="Graduate" />
          </dl>
        </div>
      </div>
    </section>
  )
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-medium uppercase tracking-wider text-white/60">{label}</dt>
      <dd className="mt-1 text-lg font-bold text-white">{value}</dd>
    </div>
  )
}