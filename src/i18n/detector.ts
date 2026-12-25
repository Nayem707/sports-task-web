import type { Locale } from '@/shared/types/common.types'
import { fallbackLng, legacyLocaleStorageKey, localeStorageKey, supportedLngs } from '@/i18n/config'

export function isAppLocale(value: string | null | undefined): value is Locale {
  return value === 'bn' || value === 'en'
}

export function normalizeLocale(value: string | null | undefined): Locale {
  if (!value) return fallbackLng
  const lower = value.toLowerCase()
  if (lower === 'bn' || lower.startsWith('bn-')) return 'bn'
  if (lower === 'en' || lower.startsWith('en-')) return 'en'
  return fallbackLng
}

export function migrateLegacyLocale(): void {
  if (typeof localStorage === 'undefined') return
  const current = localStorage.getItem(localeStorageKey)
  if (isAppLocale(current)) return
  const legacy = localStorage.getItem(legacyLocaleStorageKey)
  if (isAppLocale(legacy)) {
    localStorage.setItem(localeStorageKey, legacy)
  }
}

export const detectionOptions = {
  order: ['localStorage', 'navigator', 'htmlTag'],
  caches: ['localStorage'],
  lookupLocalStorage: localeStorageKey,
  convertDetectedLanguage: (lng: string) => normalizeLocale(lng),
}

export function persistLocale(locale: Locale): void {
  localStorage.setItem(localeStorageKey, locale)
}

export function applyDocumentLocale(locale: Locale): void {
  document.documentElement.lang = locale
  document.documentElement.dir = 'ltr'
}

export { supportedLngs }
