import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'
import { Icon, type IconName } from '@/shared/ui/Icon'

export function HomeQuickActions() {
  const { t } = useLocale()

  const actions: Array<{ to: string; label: string; preload: () => Promise<unknown>; icon: IconName }> = [
    { to: paths.events, label: t('nav.apply'), preload: pageImports.events, icon: 'apply' },
    { to: paths.applicationLookup, label: t('nav.downloadCopy'), preload: pageImports.applicationLookup, icon: 'copy' },
    { to: paths.paymentLookup, label: t('nav.pay'), preload: pageImports.paymentLookup, icon: 'pay' },
    { to: paths.results, label: t('nav.results'), preload: pageImports.results, icon: 'results' },
    { to: paths.login, label: t('home.studentLoginCta'), preload: pageImports.login, icon: 'login' },
  ]

  return (
    <section className="container-page py-10">
      <h2 className="text-2xl font-bold text-navy">{t('home.quickActions')}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {actions.map((action) => (
          <li key={action.to}>
            <Link
              to={action.to}
              className="flex min-h-20 items-center gap-3 rounded-2xl border border-line bg-white p-4 font-semibold text-navy no-underline shadow-[var(--shadow-card)] hover:border-primary"
              onMouseEnter={() => prefetch(action.preload)}
              onFocus={() => prefetch(action.preload)}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon name={action.icon} className="h-5 w-5" />
              </span>
              {action.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
