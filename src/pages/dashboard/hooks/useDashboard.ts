import { getDashboard } from '../services/dashboardService'
import { useAsync } from '@/shared/hooks/useAsync'

export function useDashboard() {
  return useAsync(() => getDashboard(), [])
}
