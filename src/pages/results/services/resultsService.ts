import type { LocalizedText, Paginated } from '@/shared/types/common.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export type ResultSummary = {
  id: string
  eventId: string
  eventTitle: LocalizedText
  sport?: LocalizedText
  publishedAt: string
  documentUrl: string
  candidates: Array<{ registrationNo: string; name: string; center: string }>
}

export type ResultLookup = {
  registrationNo: string
  name: string
  center: string
  resultId: string
  eventTitle: LocalizedText
}

export function listResults(q?: string): Promise<Paginated<ResultSummary>> {
  return apiRequest(endpoints.results, { query: { q }, auth: false })
}

export function lookupResult(registrationNo: string): Promise<ResultLookup> {
  return apiRequest(endpoints.resultLookup, {
    method: 'POST',
    body: { registrationNo },
    auth: false,
  })
}
