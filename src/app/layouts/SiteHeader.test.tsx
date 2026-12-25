import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '@/test/render'
import { SiteHeader } from '@/app/layouts/SiteHeader'

describe('SiteHeader language switcher', () => {
  it('switches language, updates html lang, and persists the choice', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />)
    const select = await screen.findByLabelText('ভাষা')
    await user.selectOptions(select, 'en')
    expect(await screen.findByLabelText('Language')).toHaveValue('en')
    expect(document.documentElement.lang).toBe('en')
    expect(localStorage.getItem('i18nextLng')).toBe('en')
  })
})
