import { listMedia } from '../services/mediaService'
import { useAsync } from '@/shared/hooks/useAsync'

export function useMediaList(category: string) {
  return useAsync(() => listMedia(category), [category])
}
