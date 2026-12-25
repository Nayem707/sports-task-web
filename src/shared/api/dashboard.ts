import type { FeeInvoice, StudentDashboard } from '../../entities/student/types'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

export function getDashboard(): Promise<StudentDashboard> {
  return apiRequest(endpoints.dashboard)
}

export function listFees(): Promise<{ items: FeeInvoice[] }> {
  return apiRequest(endpoints.fees)
}
