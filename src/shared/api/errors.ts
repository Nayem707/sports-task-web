export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly details?: unknown

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.details = details
  }
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError
}

export function normalizeError(error: unknown): ApiError {
  if (error instanceof ApiError) return error
  if (error instanceof DOMException && error.name === 'AbortError') {
    return new ApiError(408, 'timeout', 'The request timed out. Please try again.')
  }
  if (error instanceof TypeError) {
    return new ApiError(0, 'network', 'Network error. Check your connection and retry.')
  }
  if (error instanceof Error) {
    return new ApiError(500, 'unknown', error.message)
  }
  return new ApiError(500, 'unknown', 'An unexpected error occurred.')
}
