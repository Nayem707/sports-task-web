import type { ApplicantProfile, ApplicationRecord } from '@/shared/types/application.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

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

export function addApplicationSports(
  applicationId: string,
  birthRegistration: string,
  sportIds: string[],
): Promise<ApplicationRecord> {
  return apiRequest(endpoints.applicationSports(applicationId), {
    method: 'POST',
    body: { birthRegistration, sportIds },
    auth: false,
  })
}
