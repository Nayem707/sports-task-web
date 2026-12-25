import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AuthUser } from '../../entities/student/types'
import { login as loginRequest, logout as logoutRequest } from '../../shared/api/auth'
import { setAccessToken, setUnauthorizedHandler } from '../../shared/api/authToken'
import { clearSession, isSessionExpired, readSession, writeSession } from '../../shared/lib/storage'

type AuthContextValue = {
  user: AuthUser | null
  ready: boolean
  expired: boolean
  login: (userId: string, password: string) => Promise<void>
  logout: () => Promise<void>
  acknowledgeExpiry: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const USER_KEY = 'bksp.user'

function readUser(): AuthUser | null {
  try {
    const raw = sessionStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

function hydrateAuth(): { user: AuthUser | null; expired: boolean } {
  const session = readSession()
  const storedUser = readUser()
  if (session && storedUser && !isSessionExpired(session)) {
    setAccessToken(session.token)
    return { user: storedUser, expired: false }
  }
  if (session && isSessionExpired(session)) {
    clearSession()
    sessionStorage.removeItem(USER_KEY)
    setAccessToken(null)
    return { user: null, expired: true }
  }
  return { user: null, expired: false }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [hydrated] = useState(hydrateAuth)
  const [user, setUser] = useState<AuthUser | null>(hydrated.user)
  const [ready] = useState(true)
  const [expired, setExpired] = useState(hydrated.expired)

  const clearAuth = useCallback(() => {
    clearSession()
    sessionStorage.removeItem(USER_KEY)
    setAccessToken(null)
    setUser(null)
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(() => {
      clearAuth()
      setExpired(true)
    })
    return () => setUnauthorizedHandler(null)
  }, [clearAuth])

  const login = useCallback(async (userId: string, password: string) => {
    const response = await loginRequest(userId, password)
    writeSession({ token: response.token, expiresAt: response.expiresAt })
    sessionStorage.setItem(USER_KEY, JSON.stringify(response.user))
    setAccessToken(response.token)
    setUser(response.user)
    setExpired(false)
  }, [])

  const logout = useCallback(async () => {
    try {
      await logoutRequest()
    } finally {
      clearAuth()
    }
  }, [clearAuth])

  const value = useMemo(
    () => ({
      user,
      ready,
      expired,
      login,
      logout,
      acknowledgeExpiry: () => setExpired(false),
    }),
    [user, ready, expired, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
