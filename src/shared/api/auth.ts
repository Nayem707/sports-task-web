import type { AuthUser } from '../../entities/student/types'
import { apiRequest } from './client'
import { endpoints } from './endpoints'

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
