import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { PageSkeleton } from '@/shared/ui/Feedback'
import { useAuth } from '@/app/providers/AuthProvider'
import { paths } from '@/shared/config/routes'

export function RequireAuth() {
  const { user, ready } = useAuth()
  const { t } = useLocale()
  const location = useLocation()

  if (!ready) return <PageSkeleton label={t('status.loading')} />
  if (!user) return <Navigate to={paths.login} replace state={{ from: location.pathname }} />
  return <Outlet />
}
