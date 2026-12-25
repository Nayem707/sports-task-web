import type { ApplicantProfile, ApplicationRecord } from '../../entities/application/types'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

export function submitApplication(eventId: string, applicant: ApplicantProfile): Promise<ApplicationRecord> {
  return apiRequest(endpoints.applications, {
    method: 'POST',
    body: { eventId, applicant },
    auth: false,
  })
}

export function getApplication(applicationId: string): Promise<ApplicationRecord> {
  return apiRequest(endpoints.application(applicationId), { auth: false })
}

export function lookupApplication(
  applicationId: string,
  birthRegistration: string,
): Promise<ApplicationRecord> {
  return apiRequest(endpoints.applicationLookup, {
    method: 'POST',
    body: { applicationId, birthRegistration },
    auth: false,
  })
}
