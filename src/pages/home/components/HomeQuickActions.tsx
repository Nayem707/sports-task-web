import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'
import { HoverLift, Stagger, StaggerItem } from '@/shared/ui/Motion'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { HomeSection } from './HomeSection'

const ADMISSION_EVENT_ID = 'admission-2027'

export function HomeQuickActions() {
  const { t } = useLocale()

  const actions: Array<{
    to: string
    label: string
    preload: () => Promise<unknown>
    icon: IconName
  }> = [
    { to: paths.apply(ADMISSION_EVENT_ID), label: t('home.onlineAdmission'), preload: pageImports.apply, icon: 'apply' },
    { to: paths.login, label: t('home.applicantLogin'), preload: pageImports.login, icon: 'login' },
    { to: paths.results, label: t('nav.results'), preload: pageImports.results, icon: 'results' },
    { to: paths.events, label: t('nav.events'), preload: pageImports.events, icon: 'events' },
    { to: paths.notices, label: t('nav.notices'), preload: pageImports.notices, icon: 'notices' },
    { to: paths.complain, label: t('home.complaintPortal'), preload: pageImports.complain, icon: 'help' },
  ]

  return (
    <HomeSection id="quick-access" title={t('home.quickAccess')} icon="target" tone="tint">
      <Stagger>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {actions.map((action) => (
            <li key={action.to}>
              <StaggerItem>
                <HoverLift>
                  <Link
                    to={action.to}
                    className="flex min-h-16 items-center gap-3 rounded-2xl border border-line bg-white px-4 py-4 no-underline shadow-[var(--shadow-card)] transition hover:border-primary"
                    onMouseEnter={() => prefetch(action.preload)}
                    onFocus={() => prefetch(action.preload)}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon name={action.icon} />
                    </span>
                    <span className="font-bold text-navy">{action.label}</span>
                    <Icon name="chevronRight" className="ml-auto h-5 w-5 shrink-0 text-muted" />
                  </Link>
                </HoverLift>
              </StaggerItem>
            </li>
          ))}
        </ul>
      </Stagger>
    </HomeSection>
  )
}
