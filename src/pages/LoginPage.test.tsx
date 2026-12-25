import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../test/render'
import LoginPage from './LoginPage'

describe('LoginPage', () => {
  it('shows accessible validation errors', async () => {
    const user = userEvent.setup()
    renderWithProviders(<LoginPage />, '/login')
    await user.click(screen.getByRole('button', { name: /লগইন|Log in/i }))
    expect((await screen.findAllByRole('alert')).length).toBeGreaterThan(0)
    expect(screen.getByLabelText(/ইউজার আইডি|User ID/i)).toHaveAttribute('aria-invalid', 'true')
  })
})
