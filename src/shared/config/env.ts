export type ApiMode = 'mock' | 'live'

function readNumber(value: string | undefined, fallback: number): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api',
  apiMode: (import.meta.env.VITE_API_MODE ?? 'mock') as ApiMode,
  apiTimeoutMs: readNumber(import.meta.env.VITE_API_TIMEOUT_MS, 12_000),
  apiRetryCount: readNumber(import.meta.env.VITE_API_RETRY_COUNT, 1),
  isMock: (import.meta.env.VITE_API_MODE ?? 'mock') !== 'live',
} as const
