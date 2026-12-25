import { useEffect, useState } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion'
import { ButtonLink } from '@/shared/ui/Button'
import { Icon } from '@/shared/ui/Icon'

const SLIDES = ['/images/hero-bg-01.png', '/images/hero-bg.png'] as const
const SLIDE_MS = 5000

export function HomeHero() {
  const { t } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reducedMotion || paused || SLIDES.length < 2) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [paused, reducedMotion])

  function goTo(next: number) {
    setIndex((next + SLIDES.length) % SLIDES.length)
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-navy text-white min-h-[700px] flex items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {SLIDES.map((src, slideIndex) => (
          <img
            key={src}
            src={src}
            alt=""
            fetchPriority={slideIndex === 0 ? 'high' : 'low'}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-bottom transition-opacity duration-700 ${
              slideIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/85 to-navy/30 md:to-navy/10" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-navy/80 to-transparent" />
      </div>

      <div className="container-page grid gap-10 py-16 sm:py-20 md:grid-cols-[1.35fr_0.65fr] md:items-center md:gap-12 md:py-24 lg:py-28">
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

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-6">
            <StatItem label={t('home.heroStatEst', { defaultValue: 'Est.' })} value="1986" />
            <StatItem label={t('home.heroStatDisciplines', { defaultValue: 'Disciplines' })} value="8+" />
            <StatItem label={t('home.heroStatLevel', { defaultValue: 'Level' })} value="Graduate" />
          </dl>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-3"
        role="group"
        aria-label={t('home.heroSlider')}
      >
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-navy/50 text-lg text-white backdrop-blur-sm hover:bg-navy/70"
          onClick={() => goTo(index - 1)}
        >
          <span aria-hidden="true">‹</span>
          <span className="sr-only">{t('home.heroPrev')}</span>
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((src, slideIndex) => (
            <button
              key={src}
              type="button"
              aria-label={t('home.heroSlide', { current: slideIndex + 1, total: SLIDES.length })}
              aria-current={slideIndex === index ? 'true' : undefined}
              className={`h-2.5 rounded-full transition ${
                slideIndex === index ? 'w-6 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/70'
              }`}
              onClick={() => goTo(slideIndex)}
            />
          ))}
        </div>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-navy/50 text-lg text-white backdrop-blur-sm hover:bg-navy/70"
          onClick={() => goTo(index + 1)}
        >
          <span aria-hidden="true">›</span>
          <span className="sr-only">{t('home.heroNext')}</span>
        </button>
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
