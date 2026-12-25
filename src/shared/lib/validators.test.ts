import { describe, expect, it } from 'vitest'
import { applicationFee } from '@/shared/lib/money'
import { isBdMobile, isBirthRegistration, required } from '@/shared/lib/validators'
import { toPlainText } from '@/shared/lib/sanitize'

describe('validation helpers', () => {
  it('accepts Bangladeshi mobile numbers', () => {
    expect(isBdMobile('01752593649')).toBe(true)
    expect(isBdMobile('12345')).toBe(false)
  })

  it('requires 17-digit birth registration numbers', () => {
    expect(isBirthRegistration('12345678901234567')).toBe(true)
    expect(isBirthRegistration('123')).toBe(false)
  })

  it('flags empty required values', () => {
    expect(required('  ', 'Required')).toBe('Required')
    expect(required('ok', 'Required')).toBeUndefined()
  })
})

describe('money and sanitize', () => {
  it('calculates per-sport application fees', () => {
    expect(applicationFee(3, 200)).toBe(600)
  })

  it('strips markup from CMS text', () => {
    expect(toPlainText('<b>Notice</b>  body')).toBe('Notice body')
  })
})
