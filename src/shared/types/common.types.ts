export type Locale = 'bn' | 'en'

export type LocalizedText = {
  bn: string
  en: string
}

export type AsyncStatus = 'idle' | 'loading' | 'success' | 'error'

export type Paginated<T> = {
  items: T[]
  total: number
}
