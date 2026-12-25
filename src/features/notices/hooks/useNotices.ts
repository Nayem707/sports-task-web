import { listNotices } from '../../../shared/api/notices'
import { useAsync } from '../../../shared/hooks/useAsync'

export function useNotices() {
  return useAsync(() => listNotices(), [])
}
