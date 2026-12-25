import { useLocale } from '@/i18n/hooks/useLocale'

export function HomeFunctions() {
  const { t } = useLocale()

  return (
    <section className="container-page py-4">
      <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)] md:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-center p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-navy">{t('home.functionsTitle')}</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t('home.functionsBody')}</p>
        </div>
        <img
          src="/images/hero-bg.png"
          alt={t('home.functionsImageAlt')}
          width={1920}
          height={1080}
          className="h-56 w-full object-cover object-right md:h-full md:min-h-72"
        />
      </div>
    </section>
  )
}
