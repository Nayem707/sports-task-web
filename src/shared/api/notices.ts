import type { LocalizedText, Paginated } from '@/shared/types/common.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export type Notice = {
  id: string
  date: string
  title: LocalizedText
  body: LocalizedText
  href?: string
}

export function listNotices(): Promise<Paginated<Notice>> {
  return apiRequest(endpoints.notices, { auth: false })
}

export function submitContact(payload: {
  name: string
  email: string
  phone: string
  message: string
}): Promise<{ ok: boolean; ticketId: string }> {
  return apiRequest(endpoints.contact, { method: 'POST', body: payload, auth: false })
}

export function submitComplaint(payload: {
  name: string
  phone: string
  subject: string
  details: string
}): Promise<{ ok: boolean; ticketId: string }> {
  return apiRequest(endpoints.complain, { method: 'POST', body: payload, auth: false })
}
