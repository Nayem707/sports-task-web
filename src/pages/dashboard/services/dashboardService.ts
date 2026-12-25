import type { StudentDashboard } from '@/shared/types/student.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export function getDashboard(): Promise<StudentDashboard> {
  return apiRequest(endpoints.dashboard)
}
