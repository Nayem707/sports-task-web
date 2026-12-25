import { getEvent, listEvents, type EventListQuery } from '../../../shared/api/events'
import { useAsync } from '../../../shared/hooks/useAsync'

export function useEventList(query: EventListQuery) {
  return useAsync(() => listEvents(query), [query.status, query.category, query.q])
}

export function useEventDetails(eventId: string) {
  return useAsync(() => getEvent(eventId), [eventId])
}
