import { getDashboard, listFees } from '../../../shared/api/dashboard'
import { useAsync } from '../../../shared/hooks/useAsync'

export function useDashboard() {
  return useAsync(() => getDashboard(), [])
}

export function useFees() {
  return useAsync(() => listFees(), [])
}
