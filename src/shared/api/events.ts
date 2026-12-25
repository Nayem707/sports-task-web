import type { EventDetails, EventSummary } from '../../entities/event/types'
import type { Paginated } from '../types/common'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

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
