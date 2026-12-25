import type { ApplicantProfile, ApplicationRecord } from '@/shared/types/application.types'
import type { EventDetails } from '@/shared/types/event.types'
import { applicationFee } from '@/shared/lib/money'
import { ApiError } from '@/shared/api/errors'
import type { RequestOptions } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'
import { mockEvents, mockMedia, mockNotices, mockResults, mockStudent } from '@/shared/api/mocks/data'
import { mockStore, type PaymentOperator, type PaymentProvider } from '@/shared/api/mocks/store'

const MOCK_DELAY_MS = import.meta.env.MODE === 'test' ? 0 : 220

function delay(): Promise<void> {
  if (MOCK_DELAY_MS === 0) return Promise.resolve()
  return new Promise((resolve) => {
    window.setTimeout(resolve, MOCK_DELAY_MS)
  })
}

function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split('/').filter(Boolean)
  const pathParts = path.split('/').filter(Boolean)
  if (patternParts.length !== pathParts.length) return null
  const params: Record<string, string> = {}
  for (let i = 0; i < patternParts.length; i += 1) {
    const expected = patternParts[i]
    const actual = pathParts[i]
    if (!expected || !actual) return null
    if (expected.startsWith(':')) params[expected.slice(1)] = decodeURIComponent(actual)
    else if (expected !== actual) return null
  }
  return params
}

function requireEvent(id: string): EventDetails {
  const event = mockEvents.find((item) => item.id === id || item.slug === id)
  if (!event) throw new ApiError(404, 'not_found', 'Event not found.')
  return event
}

function asRecord(body: unknown): Record<string, unknown> {
  if (!body || typeof body !== 'object') throw new ApiError(400, 'invalid_body', 'Request body is required.')
  return body as Record<string, unknown>
}

export async function handleMockRequest<T>(path: string, options: RequestOptions): Promise<T> {
  await delay()
  const method = options.method ?? 'GET'
  const cleanPath = path.split('?')[0] ?? path

  if (method === 'GET' && cleanPath === endpoints.events) {
    const status = options.query?.status
    const category = options.query?.category
    const q = String(options.query?.q ?? '')
      .trim()
      .toLowerCase()
    const items = mockEvents.filter((event) => {
      if (status && status !== 'all' && event.status !== status) return false
      if (category && category !== 'all' && event.category !== category) return false
      if (!q) return true
      return `${event.title.en} ${event.title.bn}`.toLowerCase().includes(q)
    })
    return { items, total: items.length } as T
  }

  const eventParams = matchPath('/events/:id', cleanPath)
  if (method === 'GET' && eventParams?.id) {
    return requireEvent(eventParams.id) as T
  }

  if (method === 'GET' && cleanPath === endpoints.notices) {
    return { items: mockNotices, total: mockNotices.length } as T
  }

  if (method === 'POST' && cleanPath === endpoints.applications) {
    const body = asRecord(options.body)
    const eventId = String(body.eventId ?? '')
    const event = requireEvent(eventId)
    if (!event.canApply) throw new ApiError(409, 'closed', 'Applications for this event are closed.')
    const applicant = body.applicant as ApplicantProfile
    if (!applicant?.sportIds?.length && event.sports.length > 0) {
      throw new ApiError(400, 'validation', 'Select at least one sport.')
    }
    const id = mockStore.nextApplicationId()
    const record: ApplicationRecord = {
      id,
      eventId: event.id,
      status: event.feePerSport > 0 ? 'payment_pending' : 'submitted',
      applicant,
      feeAmount: applicationFee(applicant.sportIds.length || 1, event.feePerSport),
      createdAt: new Date().toISOString(),
    }
    mockStore.saveApplication(record)
    return record as T
  }

  if (method === 'POST' && cleanPath === endpoints.applicationLookup) {
    const body = asRecord(options.body)
    const id = String(body.applicationId ?? '').trim()
    const birthRegistration = String(body.birthRegistration ?? '').trim()
    const record = mockStore.getApplication(id)
    if (!record || record.applicant.birthRegistration !== birthRegistration) {
      throw new ApiError(404, 'not_found', 'No matching application was found.')
    }
    return record as T
  }

  const applicationSportsParams = matchPath('/applications/:id/sports', cleanPath)
  if (method === 'POST' && applicationSportsParams?.id) {
    const body = asRecord(options.body)
    const birthRegistration = String(body.birthRegistration ?? '').trim()
    const record = mockStore.getApplication(applicationSportsParams.id)
    if (!record || record.applicant.birthRegistration !== birthRegistration) {
      throw new ApiError(404, 'not_found', 'No matching application was found.')
    }
    const event = requireEvent(record.eventId)
    if (!event.canApply) throw new ApiError(409, 'closed', 'Applications for this event are closed.')
    const requested = Array.isArray(body.sportIds) ? body.sportIds.map((item) => String(item)) : []
    const allowed = new Set(event.sports.map((sport) => sport.id))
    if (requested.some((id) => !allowed.has(id))) {
      throw new ApiError(400, 'validation', 'Select sports from this event.')
    }
    const nextIds = [...new Set([...record.applicant.sportIds, ...requested])]
    if (nextIds.length === record.applicant.sportIds.length) {
      throw new ApiError(400, 'validation', 'Select at least one new sport.')
    }
    record.applicant.sportIds = nextIds
    // shortcut: a paid application is charged the full updated fee, split the extra amount when the payment contract is confirmed
    record.feeAmount = applicationFee(nextIds.length || 1, event.feePerSport)
    if (record.feeAmount > 0) record.status = 'payment_pending'
    mockStore.saveApplication(record)
    return record as T
  }

  const applicationParams = matchPath('/applications/:id', cleanPath)
  if (method === 'GET' && applicationParams?.id) {
    const record = mockStore.getApplication(applicationParams.id)
    if (!record) throw new ApiError(404, 'not_found', 'Application not found.')
    return record as T
  }

  if (method === 'POST' && cleanPath === endpoints.payments) {
    const body = asRecord(options.body)
    const purpose = body.purpose === 'college-fee' ? 'college-fee' : 'application'
    const referenceId = String(body.referenceId ?? '')
    const provider = (body.provider ?? 'ekpay') as PaymentProvider
    const operator = (body.operator ?? 'bkash') as PaymentOperator
    let amount: number
    if (purpose === 'application') {
      const application = mockStore.getApplication(referenceId)
      if (!application) throw new ApiError(404, 'not_found', 'Application not found.')
      if (application.status === 'paid') throw new ApiError(409, 'already_paid', 'This application is already paid.')
      amount = application.feeAmount
    } else {
      const invoice = mockStore.listInvoices().find((item) => item.id === referenceId)
      if (!invoice) throw new ApiError(404, 'not_found', 'Invoice not found.')
      if (invoice.status === 'paid') throw new ApiError(409, 'already_paid', 'This invoice is already paid.')
      amount = invoice.amount
    }
    const id = `PAY-${Date.now()}`
    const payment = mockStore.savePayment({
      id,
      purpose,
      referenceId,
      amount,
      provider,
      operator,
      status: 'initiated',
      redirectUrl: `/payment/gateway/${id}`,
      createdAt: new Date().toISOString(),
    })
    return payment as T
  }

  const paymentParams = matchPath('/payments/:id', cleanPath)
  if (method === 'GET' && paymentParams?.id) {
    const payment = mockStore.getPayment(paymentParams.id)
    if (!payment) throw new ApiError(404, 'not_found', 'Payment not found.')
    return payment as T
  }

  const confirmParams = matchPath('/payments/:id/confirm', cleanPath)
  if (method === 'POST' && confirmParams?.id) {
    const payment = mockStore.getPayment(confirmParams.id)
    if (!payment) throw new ApiError(404, 'not_found', 'Payment not found.')
    const body = options.body ? asRecord(options.body) : {}
    const outcome = body.outcome === 'cancel' ? 'cancelled' : 'paid'
    payment.status = outcome
    mockStore.savePayment(payment)
    if (outcome === 'paid' && payment.purpose === 'application') {
      const application = mockStore.getApplication(payment.referenceId)
      if (application) {
        application.status = 'paid'
        application.paidAt = new Date().toISOString()
        mockStore.saveApplication(application)
      }
    }
    if (outcome === 'paid' && payment.purpose === 'college-fee') {
      mockStore.markInvoicePaid(payment.referenceId)
    }
    return payment as T
  }

  if (method === 'GET' && cleanPath === endpoints.results) {
    const q = String(options.query?.q ?? '')
      .trim()
      .toLowerCase()
    const items = mockResults.filter((item) => {
      if (!q) return true
      return `${item.eventTitle.en} ${item.eventTitle.bn} ${item.id}`.toLowerCase().includes(q)
    })
    return { items, total: items.length } as T
  }

  if (method === 'POST' && cleanPath === endpoints.resultLookup) {
    const body = asRecord(options.body)
    const registrationNo = String(body.registrationNo ?? '').trim().toUpperCase()
    const match = mockResults
      .flatMap((result) =>
        result.candidates.map((candidate) => ({
          ...candidate,
          resultId: result.id,
          eventTitle: result.eventTitle,
        })),
      )
      .find((candidate) => candidate.registrationNo.toUpperCase() === registrationNo)
    if (!match) throw new ApiError(404, 'not_found', 'No result found for this registration number.')
    return match as T
  }

  if (method === 'GET' && cleanPath === endpoints.media) {
    const category = options.query?.category
    const items = mockMedia.filter((item) => !category || category === 'all' || item.category === category)
    return { items, total: items.length } as T
  }

  if (method === 'POST' && cleanPath === endpoints.login) {
    const body = asRecord(options.body)
    const userId = String(body.userId ?? '').trim()
    const password = String(body.password ?? '')
    if (userId === mockStudent.userId && password === mockStudent.password) {
      return {
        token: 'mock-student-token',
        expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8).toISOString(),
        user: { id: 'stu-1', userId, name: mockStudent.name, role: 'student' },
      } as T
    }
    throw new ApiError(401, 'invalid_credentials', 'User ID or password is incorrect.')
  }

  if (method === 'POST' && cleanPath === endpoints.logout) {
    return { ok: true } as T
  }

  if (method === 'GET' && cleanPath === endpoints.dashboard) {
    return {
      user: { id: 'stu-1', userId: mockStudent.userId, name: mockStudent.name, role: 'student' },
      program: mockStudent.program,
      invoices: mockStore.listInvoices(),
      applications: mockStore.listApplications().map((item) => ({
        id: item.id,
        eventTitle: item.eventId,
        status: item.status,
      })),
    } as T
  }

  if (method === 'GET' && cleanPath === endpoints.fees) {
    return { items: mockStore.listInvoices() } as T
  }

  if (
    method === 'POST' &&
    (cleanPath === endpoints.contact ||
      cleanPath === endpoints.complain ||
      cleanPath === endpoints.organization ||
      cleanPath === endpoints.recommendTalent)
  ) {
    return { ok: true, ticketId: `TKT-${Date.now()}` } as T
  }

  throw new ApiError(404, 'not_found', `No mock handler for ${method} ${cleanPath}`)
}
