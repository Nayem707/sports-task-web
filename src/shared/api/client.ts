import { env } from '@/shared/config/env'
import { getAccessToken, notifyUnauthorized } from '@/shared/api/authToken'
import { ApiError, normalizeError } from '@/shared/api/errors'
import { handleMockRequest } from '@/shared/api/mocks/handlers'

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'

export type RequestOptions = {
  method?: HttpMethod
  body?: unknown
  query?: Record<string, string | number | boolean | undefined>
  signal?: AbortSignal
  auth?: boolean
  timeoutMs?: number
  retry?: number
}

function buildUrl(path: string, query?: RequestOptions['query']): string {
  const url = new URL(path.startsWith('http') ? path : `${env.apiBaseUrl}${path}`, window.location.origin)
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== '') url.searchParams.set(key, String(value))
    }
  }
  return url.toString()
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) return null
  try {
    return JSON.parse(text) as unknown
  } catch {
    return text
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

async function liveRequest<T>(path: string, options: RequestOptions): Promise<T> {
  const timeoutMs = options.timeoutMs ?? env.apiTimeoutMs
  const retries = options.retry ?? env.apiRetryCount
  let lastError: unknown

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), timeoutMs)
    const onAbort = () => controller.abort()
    options.signal?.addEventListener('abort', onAbort)

    try {
      const headers = new Headers({ Accept: 'application/json' })
      if (options.body !== undefined) headers.set('Content-Type', 'application/json')
      if (options.auth !== false) {
        const token = getAccessToken()
        if (token) headers.set('Authorization', `Bearer ${token}`)
      }

      const response = await fetch(buildUrl(path, options.query), {
        method: options.method ?? 'GET',
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        signal: controller.signal,
        credentials: 'include',
      })

      const payload = await parseBody(response)
      if (response.status === 401) {
        notifyUnauthorized()
        throw new ApiError(401, 'unauthorized', 'Authentication required or session expired.')
      }
      if (!response.ok) {
        const message =
          typeof payload === 'object' && payload && 'message' in payload
            ? String((payload as { message: unknown }).message)
            : 'Request failed.'
        throw new ApiError(response.status, 'http_error', message, payload)
      }
      return payload as T
    } catch (error) {
      lastError = error
      const normalized = normalizeError(error)
      const retryable = normalized.code === 'network' || normalized.code === 'timeout' || normalized.status >= 500
      if (!retryable || attempt === retries) throw normalized
      await sleep(250 * (attempt + 1))
    } finally {
      window.clearTimeout(timeout)
      options.signal?.removeEventListener('abort', onAbort)
    }
  }

  throw normalizeError(lastError)
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (env.isMock) {
    return handleMockRequest<T>(path, options)
  }
  return liveRequest<T>(path, options)
}
