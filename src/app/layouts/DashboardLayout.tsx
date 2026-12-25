import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { PageSkeleton } from '../../shared/ui/Feedback'
import { useAuth } from '../providers/AuthProvider'
import { useLocale } from '../providers/LocaleProvider'
import { paths } from '../router/paths'

export function RequireAuth() {
  const { user, ready } = useAuth()
  const { tx } = useLocale()
  const location = useLocation()

  if (!ready) return <PageSkeleton label={tx('loading')} />
  if (!user) return <Navigate to={paths.login} replace state={{ from: location.pathname }} />
  return <Outlet />
}
