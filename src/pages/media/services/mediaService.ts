import type { LocalizedText, Paginated } from '@/shared/types/common.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export type MediaDocument = {
  id: string
  title: LocalizedText
  category: 'result' | 'guideline'
  publishedAt: string
  fileUrl: string
  fileType: string
}

export function listMedia(category?: string): Promise<Paginated<MediaDocument>> {
  return apiRequest(endpoints.media, { query: { category }, auth: false })
}
