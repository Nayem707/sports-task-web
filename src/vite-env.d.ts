/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL?: string
  readonly VITE_API_MODE?: 'mock' | 'live'
  readonly VITE_API_TIMEOUT_MS?: string
  readonly VITE_API_RETRY_COUNT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
