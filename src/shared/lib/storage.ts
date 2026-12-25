const SESSION_KEY = 'bksp.session'

export type StoredSession = {
  token: string
  expiresAt: string
}

export function readSession(): StoredSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as StoredSession
    if (!parsed.token || !parsed.expiresAt) return null
    return parsed
  } catch {
    return null
  }
}

export function writeSession(session: StoredSession): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY)
}

export function isSessionExpired(session: StoredSession, now = Date.now()): boolean {
  return new Date(session.expiresAt).getTime() <= now
}
