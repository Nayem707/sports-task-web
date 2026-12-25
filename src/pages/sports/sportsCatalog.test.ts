import { describe, expect, it } from 'vitest'
import { findSport, sportsCatalog } from './constants/sportsCatalog'

describe('sports catalog', () => {
  it('keeps the published archery admission facts', () => {
    expect(findSport('archery')).toMatchObject({
      admissionClasses: [9, 8, 7, 6, 5],
      heightFeet: 4,
      heightInches: 1,
      ageFrom: 9,
      ageTo: 14,
      weightKg: 30,
    })
  })

  it('gives every sport a photo and admission facts', () => {
    expect(sportsCatalog).toHaveLength(22)
    expect(sportsCatalog.every((sport) => sport.photo && sport.admissionClasses.length > 0 && sport.ageFrom <= sport.ageTo)).toBe(true)
    expect(findSport('unknown')).toBeUndefined()
  })
})
