import type { LocalizedText } from '@/shared/types/common.types'

export type EventStatus = 'running' | 'upcoming' | 'closed'
export type EventCategory = 'admission' | 'course' | 'camp' | 'academic'

export type SportOption = {
  id: string
  name: LocalizedText
}

export type ExamCenter = {
  id: string
  name: LocalizedText
}

export type EventSummary = {
  id: string
  slug: string
  title: LocalizedText
  category: EventCategory
  status: EventStatus
  startDate: string
  endDate: string
  feePerSport: number
  admissionYear?: number
}

export type EventDetails = EventSummary & {
  summary: LocalizedText
  eligibility: LocalizedText[]
  sports: SportOption[]
  centers: ExamCenter[]
  enrollmentStart?: string
  enrollmentEnd?: string
  circularUrl?: string
  canApply: boolean
}
