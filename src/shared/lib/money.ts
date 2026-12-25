import type { Locale } from '@/shared/types/common.types'

export function formatBdt(amount: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'bn' ? 'bn-BD' : 'en-BD', {
    style: 'currency',
    currency: 'BDT',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function applicationFee(sportCount: number, feePerSport: number): number {
  return Math.max(0, sportCount) * feePerSport
}
