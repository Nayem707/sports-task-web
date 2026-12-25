import { describe, expect, it } from 'vitest'
import { ApiError, normalizeError } from '@/shared/api/errors'

describe('normalizeError', () => {
  it('keeps API errors intact', () => {
    const error = new ApiError(404, 'not_found', 'Missing')
    expect(normalizeError(error)).toBe(error)
  })

  it('maps network failures', () => {
    expect(normalizeError(new TypeError('Failed to fetch')).code).toBe('network')
  })
})
