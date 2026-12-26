import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AccessibilityMenu } from '@/app/accessibility/AccessibilityMenu'
import { renderWithProviders } from '@/test/render'

describe('AccessibilityMenu', () => {
  it('opens, increases font size, and resets saved settings', async () => {
    const user = userEvent.setup()
    renderWithProviders(<AccessibilityMenu />)

    await user.click(await screen.findByRole('button', { name: 'অ্যাক্সেসিবিলিটি মেনু খুলুন' }))
    expect(await screen.findByRole('heading', { name: 'অ্যাক্সেসিবিলিটি মেনু' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'ফন্ট সাইজ বাড়ান' }))
    expect(document.documentElement.dataset.a11yFont).toBe('2')
    expect(localStorage.getItem('bksp.a11y')).toContain('"fontSizeLevel":2')

    await user.click(screen.getByRole('button', { name: 'সব রিসেট করুন' }))
    expect(document.documentElement.dataset.a11yFont).toBe('1')

    await user.click(screen.getByRole('button', { name: 'বন্ধ' }))
    await waitFor(() => {
      expect(document.getElementById('accessibility-menu-dialog')).not.toHaveAttribute('open')
    })

    await user.click(screen.getByRole('button', { name: 'অ্যাক্সেসিবিলিটি মেনু খুলুন' }))
    const dialog = document.getElementById('accessibility-menu-dialog')
    expect(dialog).toHaveAttribute('open')
    await user.click(dialog!)
    await waitFor(() => {
      expect(dialog).not.toHaveAttribute('open')
    })
  })
})
