import type { EventDetails, EventSummary } from '@/shared/types/event.types'
import type { Paginated } from '@/shared/types/common.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export type EventListQuery = {
  status?: string
  category?: string
  q?: string
}

export function listEvents(query: EventListQuery = {}): Promise<Paginated<EventSummary>> {
  return apiRequest(endpoints.events, { query, auth: false })
}

export function getEvent(eventId: string): Promise<EventDetails> {
  return apiRequest(endpoints.event(eventId), { auth: false })
}
