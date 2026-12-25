import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import i18n from '../i18n'
import { renderWithProviders } from '../test/render'
import LoginPage from './LoginPage'

describe('LoginPage', () => {
  it('shows accessible validation errors', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, '/login')
    await user.click(await screen.findByRole('button', { name: /লগইন|Log in/i }))
    expect((await screen.findAllByRole('alert')).length).toBeGreaterThan(0)
    expect(screen.getByLabelText(/ইউজার আইডি|User ID/i)).toHaveAttribute('aria-invalid', 'true')
  })

  it('updates validation copy after a language change', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, '/login')
    await user.click(await screen.findByRole('button', { name: 'লগইন' }))
    expect((await screen.findAllByText('এই ঘরটি পূরণ করতে হবে')).length).toBeGreaterThan(0)
    await i18n.changeLanguage('en')
    expect((await screen.findAllByText('This field is required')).length).toBeGreaterThan(0)
  })
})
