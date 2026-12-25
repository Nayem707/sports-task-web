import { Navigate, useParams } from 'react-router-dom'
import { paths } from '@/shared/config/routes'

export function LegacyEventRedirect() {
  const { eventId = '' } = useParams()
  return <Navigate to={paths.event(eventId)} replace />
}

export function LegacyApplyRedirect() {
  const { eventId = '' } = useParams()
  return <Navigate to={paths.apply(eventId)} replace />
}
