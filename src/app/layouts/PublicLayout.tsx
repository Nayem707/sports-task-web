import { Outlet } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { Alert } from '@/shared/ui/Feedback'
import { useAuth } from '@/app/providers/AuthProvider'
import { SiteFooter } from '@/app/layouts/SiteFooter'
import { SiteHeader } from '@/app/layouts/SiteHeader'

export function PublicLayout() {
  const { t } = useLocale()
  const { expired, acknowledgeExpiry } = useAuth()

  return (
    <>
      <a className="skip-link" href="#main">
        {t('nav.skipToContent')}
      </a>
      <SiteHeader />
      <div className="no-print border-b border-warning/30 bg-warning-soft">
        <div className="container-page py-2 text-sm text-warning">{t('site.officialNotice')}</div>
      </div>
      {expired ? (
        <div className="container-page pt-4">
          <Alert tone="warning" title={t('site.sessionExpired')}>
            <button type="button" className="underline" onClick={acknowledgeExpiry}>
              {t('actions.ok')}
            </button>
          </Alert>
        </div>
      ) : null}
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </>
  )
}
