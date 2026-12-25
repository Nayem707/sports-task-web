import { listMedia } from '../../../shared/api/media'
import { useAsync } from '../../../shared/hooks/useAsync'

export function useMediaList(category: string) {
  return useAsync(() => listMedia(category), [category])
}
