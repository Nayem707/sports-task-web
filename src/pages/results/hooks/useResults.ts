import { listResults, lookupResult } from '../services/resultsService'
import { useAsync } from '@/shared/hooks/useAsync'

export function useResultList(query: string) {
  return useAsync(() => listResults(query), [query])
}

export { lookupResult }
