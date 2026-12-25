import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'
import { Icon, type IconName } from '@/shared/ui/Icon'

export function HomeQuickActions() {
  const { t } = useLocale()

  const actions: Array<{
    to: string
    label: string
    hint: string
    preload: () => Promise<unknown>
    icon: IconName
    tile: string
  }> = [
    { to: paths.events, label: t('nav.apply'), hint: t('home.serviceApplyHint'), preload: pageImports.events, icon: 'apply', tile: 'bg-amber-50 text-amber-700' },
    { to: paths.applicationLookup, label: t('nav.downloadCopy'), hint: t('home.serviceCopyHint'), preload: pageImports.applicationLookup, icon: 'copy', tile: 'bg-yellow-50 text-yellow-700' },
    { to: paths.paymentLookup, label: t('nav.pay'), hint: t('home.servicePayHint'), preload: pageImports.paymentLookup, icon: 'pay', tile: 'bg-sky-50 text-sky-700' },
    { to: paths.results, label: t('nav.results'), hint: t('home.serviceResultsHint'), preload: pageImports.results, icon: 'results', tile: 'bg-emerald-50 text-emerald-700' },
    { to: paths.login, label: t('home.studentLoginCta'), hint: t('home.serviceLoginHint'), preload: pageImports.login, icon: 'login', tile: 'bg-teal-50 text-teal-700' },
  ]

  return (
    <section className="container-page py-10">
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm font-semibold text-primary">
        <Icon name="events" className="h-4 w-4" />
        {t('home.servicesBadge')}
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy">{t('home.servicesTitle')}</h2>
      <p className="mt-2 max-w-3xl text-muted">{t('home.servicesLead')}</p>
      <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="overflow-hidden rounded-2xl bg-[#eef7f2]">
          <img
            src="/images/hero-bg-01.png"
            alt={t('home.servicesImageAlt')}
            width={1920}
            height={1080}
            className="h-56 w-full object-cover object-right lg:h-full lg:min-h-[28rem]"
          />
        </div>
        <ul className="grid gap-3">
          {actions.map((action) => (
            <li key={action.to}>
              <Link
                to={action.to}
                className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 no-underline shadow-[var(--shadow-card)] hover:border-primary"
                onMouseEnter={() => prefetch(action.preload)}
                onFocus={() => prefetch(action.preload)}
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.tile}`}>
                  <Icon name={action.icon} className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-bold text-navy">{action.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{action.hint}</span>
                </span>
                <Icon name="chevronRight" className="h-5 w-5 shrink-0 text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
