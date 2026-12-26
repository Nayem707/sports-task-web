import { useEffect, useState } from 'react'
import { A11Y_EVENT } from '@/app/accessibility/types'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { usePrefersReducedMotion } from '@/shared/hooks/usePrefersReducedMotion'
import { ButtonLink } from '@/shared/ui/Button'
import { FadeIn } from '@/shared/ui/Motion'
import { Icon } from '@/shared/ui/Icon'

const SLIDES = ['/images/hero-bg-01.png', '/images/hero-bg.png'] as const
const SLIDE_MS = 6000
const ADMISSION_EVENT_ID = 'admission-2027'

export function HomeHero() {
  const { t } = useLocale()
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stopAnimations, setStopAnimations] = useState(false)

  useEffect(() => {
    const sync = () => setStopAnimations(document.documentElement.hasAttribute('data-a11y-stop-animations'))
    sync()
    window.addEventListener(A11Y_EVENT, sync)
    return () => window.removeEventListener(A11Y_EVENT, sync)
  }, [])

  useEffect(() => {
    if (reducedMotion || stopAnimations || paused || SLIDES.length < 2) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % SLIDES.length)
    }, SLIDE_MS)
    return () => window.clearInterval(id)
  }, [paused, reducedMotion, stopAnimations])

  function goTo(next: number) {
    setIndex((next + SLIDES.length) % SLIDES.length)
  }

  return (
    <section
      className="relative isolate overflow-hidden bg-primary-dark text-white"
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
            className={`absolute inset-0 h-full w-full object-cover object-right transition-opacity duration-700 ${
              slideIndex === index ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-navy md:bg-transparent" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-navy from-20% via-navy/80 via-45% to-navy/15 md:block" />
      </div>

      <div className="container-page relative flex min-h-[32rem] items-start pt-10 pb-32 sm:min-h-[36rem] sm:items-center sm:pt-16 sm:pb-28 lg:min-h-[40rem]">
        <FadeIn className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm font-semibold">
            <Icon name="star" className="h-4 w-4 text-white" />
            {t('site.tagline')}
          </p>
          <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {t('home.heroTitle')}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/90 sm:text-lg">{t('home.heroLead')}</p>
          <div className="mt-8 flex flex-col gap-3 pr-14 sm:flex-row sm:flex-wrap sm:pr-0">
            <ButtonLink to={paths.apply(ADMISSION_EVENT_ID)} size="lg" className="w-full justify-center sm:w-auto">
              <Icon name="apply" />
              {t('home.applyAdmission')}
            </ButtonLink>
            <ButtonLink
              to={paths.sports}
              variant="ghost"
              size="lg"
              className="w-full justify-center border-white/50 bg-white/10 text-white hover:bg-white/20 sm:w-auto"
            >
              <Icon name="sport" />
              {t('home.exploreSports')}
            </ButtonLink>
          </div>
        </FadeIn>
      </div>

      <div
        className="absolute inset-x-0 bottom-20 z-10 flex items-center justify-center gap-3 sm:bottom-4"
        role="group"
        aria-label={t('home.heroSlider')}
      >
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-primary-dark/70 text-lg text-white hover:bg-primary-dark"
          onClick={() => goTo(index - 1)}
        >
          <Icon name="chevronLeft" className="h-5 w-5" />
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-primary-dark/70 text-lg text-white hover:bg-primary-dark"
          onClick={() => goTo(index + 1)}
        >
          <Icon name="chevronRight" className="h-5 w-5" />
          <span className="sr-only">{t('home.heroNext')}</span>
        </button>
      </div>
    </section>
  )
}
