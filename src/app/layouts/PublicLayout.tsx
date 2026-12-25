import { Outlet } from 'react-router-dom'
import { Alert } from '../../shared/ui/Feedback'
import { useAuth } from '../providers/AuthProvider'
import { useLocale } from '../providers/LocaleProvider'
import { SiteFooter } from './SiteFooter'
import { SiteHeader } from './SiteHeader'

export function PublicLayout() {
  const { tx } = useLocale()
  const { expired, acknowledgeExpiry } = useAuth()

  return (
    <>
      <a className="skip-link" href="#main">
        {tx('skipToContent')}
      </a>
      <SiteHeader />
      <div className="no-print border-b border-warning/30 bg-warning-soft">
        <div className="container-page py-2 text-sm text-warning">{tx('officialNotice')}</div>
      </div>
      {expired ? (
        <div className="container-page pt-4">
          <Alert tone="warning" title={tx('sessionExpired')}>
            <button type="button" className="underline" onClick={acknowledgeExpiry}>
              OK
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
