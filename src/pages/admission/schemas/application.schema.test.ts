import { describe, expect, it } from 'vitest'
import { emptyApplication, validateApplication } from './application.schema'

describe('validateApplication', () => {
  it('returns errors for an empty form', () => {
    const errors = validateApplication(emptyApplication(), true)
    expect(errors.nameEn).toBe('form.required')
    expect(errors.sportIds).toBe('errors.sport')
    expect(errors.declaration).toBe('errors.declaration')
  })

  it('accepts a complete valid application', () => {
    const values = {
      ...emptyApplication(),
      nameEn: 'Rahim Uddin',
      nameBn: 'রহিম উদ্দিন',
      dateOfBirth: '2013-05-01',
      birthRegistration: '12345678901234567',
      currentClass: '6',
      guardianName: 'Karim',
      guardianRelation: 'Father',
      guardianPhone: '01712345678',
      phone: '01812345678',
      address: 'Savar',
      division: 'Dhaka',
      district: 'Dhaka',
      centerId: 'dhaka',
      sportIds: ['football'],
      declaration: true,
    }
    expect(validateApplication(values, true)).toEqual({})
  })
})
