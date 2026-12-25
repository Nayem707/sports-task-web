import { describe, expect, it } from 'vitest'
import { localeStorageKey, legacyLocaleStorageKey } from '@/i18n/config'
import { migrateLegacyLocale, normalizeLocale, persistLocale } from '@/i18n/detector'

describe('locale detection helpers', () => {
  it('maps Bengali and English language tags', () => {
    expect(normalizeLocale('bn-BD')).toBe('bn')
    expect(normalizeLocale('en-US')).toBe('en')
    expect(normalizeLocale('fr')).toBe('en')
  })

  it('persists the selected locale', () => {
    persistLocale('en')
    expect(localStorage.getItem(localeStorageKey)).toBe('en')
  })

  it('migrates the legacy locale key', () => {
    localStorage.removeItem(localeStorageKey)
    localStorage.setItem(legacyLocaleStorageKey, 'en')
    migrateLegacyLocale()
    expect(localStorage.getItem(localeStorageKey)).toBe('en')
  })
})
