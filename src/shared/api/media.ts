import type { LocalizedText, Paginated } from '../types/common'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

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
