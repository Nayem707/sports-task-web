import { describe, expect, it } from 'vitest'
import { filterGalleryItems, galleryCatalog, splitGalleryEvents } from './constants/galleryCatalog'

describe('filterGalleryItems', () => {
  it('filters photos by event and category', () => {
    const byEvent = filterGalleryItems(galleryCatalog, 'coaches-course-2026', 'all')
    expect(byEvent.length).toBeGreaterThan(0)
    expect(byEvent.every((item) => item.eventId === 'coaches-course-2026')).toBe(true)

    const byCategory = filterGalleryItems(galleryCatalog, 'all', 'camp')
    expect(byCategory.every((item) => item.category === 'camp')).toBe(true)

    expect(filterGalleryItems(galleryCatalog, 'admission-2027', 'camp')).toEqual([])
  })

  it('splits latest events from old events', () => {
    const split = splitGalleryEvents([
      { id: 'admission-2027', status: 'running' },
      { id: 'bss-honours-2026', status: 'upcoming' },
      { id: 'coaches-course-2026', status: 'closed' },
    ])
    expect(split.latest.map((event) => event.id)).toEqual(['admission-2027', 'bss-honours-2026'])
    expect(split.old.map((event) => event.id)).toEqual(['coaches-course-2026'])
  })
})
