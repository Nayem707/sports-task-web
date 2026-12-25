import { describe, expect, it } from 'vitest'
import admissionBn from './locales/bn/admission.json'
import admissionEn from './locales/en/admission.json'
import aboutBn from './locales/bn/about.json'
import aboutEn from './locales/en/about.json'
import commonBn from './locales/bn/common.json'
import commonEn from './locales/en/common.json'
import dashboardBn from './locales/bn/dashboard.json'
import dashboardEn from './locales/en/dashboard.json'
import eventsBn from './locales/bn/events.json'
import eventsEn from './locales/en/events.json'
import paymentsBn from './locales/bn/payments.json'
import paymentsEn from './locales/en/payments.json'

const sources = import.meta.glob(['../**/*.{ts,tsx}', '!../i18n/i18n.migration.test.ts'], {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

function flatten(value: unknown, prefix = ''): string[] {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      flatten(child, prefix ? `${prefix}.${key}` : key),
    )
  }
  return [prefix]
}

describe('i18n migration gates', () => {
  it('does not import LocaleProvider after migration', () => {
    const offenders = Object.entries(sources)
      .filter(([, source]) => source.includes("providers/LocaleProvider") || source.includes('LocaleProvider'))
      .map(([file]) => file)
    expect(offenders).toEqual([])
  })

  it('keeps English and Bangla namespace keys in sync', () => {
    const pairs = [
      [commonEn, commonBn],
      [aboutEn, aboutBn],
      [eventsEn, eventsBn],
      [admissionEn, admissionBn],
      [paymentsEn, paymentsBn],
      [dashboardEn, dashboardBn],
    ] as const
    for (const [en, bn] of pairs) {
      expect(flatten(bn).sort()).toEqual(flatten(en).sort())
    }
  })
})
