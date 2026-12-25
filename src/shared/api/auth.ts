import type { AuthUser } from '@/shared/types/student.types'
import { apiRequest } from '@/shared/api/client'
import { endpoints } from '@/shared/api/endpoints'

export type LoginResponse = {
  token: string
  expiresAt: string
  user: AuthUser
}

export function login(userId: string, password: string): Promise<LoginResponse> {
  return apiRequest(endpoints.login, {
    method: 'POST',
    body: { userId, password },
    auth: false,
  })
}

export function logout(): Promise<{ ok: boolean }> {
  return apiRequest(endpoints.logout, { method: 'POST' })
}
