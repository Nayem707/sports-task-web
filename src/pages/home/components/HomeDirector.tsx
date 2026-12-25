import { useLocale } from '@/i18n/hooks/useLocale'

export function HomeDirector() {
  const { t } = useLocale()

  return (
    <section className="container-page py-10">
      <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-start sm:p-8">
        <img
          src="/images/director-general.png"
          alt={t('home.directorName')}
          width={450}
          height={570}
          className="h-48 w-36 shrink-0 rounded-xl object-cover object-top shadow-sm"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t('home.directorTitle')}</p>
          <h2 className="mt-1 text-2xl font-bold text-navy">{t('home.directorName')}</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{t('home.directorBrief')}</p>
        </div>
      </div>
    </section>
  )
}
