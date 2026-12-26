import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { Alert } from '@/shared/ui/Feedback'
import { useAuth } from '@/app/providers/AuthProvider'
import { AccessibilityMenu } from '@/app/accessibility/AccessibilityMenu'
import { ScrollToTop } from '@/app/layouts/ScrollToTop'
import { SiteFooter } from '@/app/layouts/SiteFooter'
import { SiteHeader } from '@/app/layouts/SiteHeader'

export function PublicLayout() {
  const { t } = useLocale()
  const { expired, acknowledgeExpiry } = useAuth()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])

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
      <ScrollToTop />
      <AccessibilityMenu />
    </>
  )
}
