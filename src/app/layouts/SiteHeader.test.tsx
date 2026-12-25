import { screen, within } from '@testing-library/react'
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

  it('opens the application menu and links to applicant copy', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />)
    await user.selectOptions(await screen.findByLabelText('ভাষা'), 'en')
    const nav = await screen.findByRole('navigation', { name: 'Primary' })
    await user.click(within(nav).getByRole('button', { name: 'Application' }))
    expect(within(nav).getByRole('link', { name: 'Download Applicant Copy' })).toHaveAttribute(
      'href',
      '/application/copy',
    )
    expect(within(nav).getByRole('link', { name: 'Results' })).toHaveAttribute('href', '/results')
  })

  it('puts gallery under the events menu', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />)
    await user.selectOptions(await screen.findByLabelText('ভাষা'), 'en')
    const nav = await screen.findByRole('navigation', { name: 'Primary' })
    await user.click(within(nav).getByRole('button', { name: 'Events menu' }))
    expect(within(nav).getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '/gallery')
  })
})
