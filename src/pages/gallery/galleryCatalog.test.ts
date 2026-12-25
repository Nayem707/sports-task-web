import { describe, expect, it } from 'vitest'
import { filterGalleryItems, galleryCatalog } from './constants/galleryCatalog'

describe('filterGalleryItems', () => {
  it('filters photos by event and category', () => {
    const byEvent = filterGalleryItems(galleryCatalog, 'coaches-course-2026', 'all')
    expect(byEvent.length).toBeGreaterThan(0)
    expect(byEvent.every((item) => item.eventId === 'coaches-course-2026')).toBe(true)

    const byCategory = filterGalleryItems(galleryCatalog, 'all', 'camp')
    expect(byCategory.every((item) => item.category === 'camp')).toBe(true)

    expect(filterGalleryItems(galleryCatalog, 'admission-2027', 'camp')).toEqual([])
  })
})
