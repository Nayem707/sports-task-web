import { listFees } from '../services/paymentsService'
import { useAsync } from '@/shared/hooks/useAsync'

export function useFees() {
  return useAsync(() => listFees(), [])
}
