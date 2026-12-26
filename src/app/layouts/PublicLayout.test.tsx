import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Link, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { PublicLayout } from '@/app/layouts/PublicLayout'
import { renderWithProviders } from '@/test/render'

function LayoutRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Link to="/about">About</Link>} />
        <Route path="about" element={<p>About page</p>} />
      </Route>
    </Routes>
  )
}

describe('PublicLayout scroll', () => {
  it('scrolls to the top when the route changes', async () => {
    const user = userEvent.setup()
    const scrollTo = vi.fn()
    window.scrollTo = scrollTo as typeof window.scrollTo
    renderWithProviders(<LayoutRoutes />)
    await user.click(await screen.findByRole('link', { name: 'About' }))
    expect(await screen.findByText('About page')).toBeInTheDocument()
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' })
  })

  it('shows a scroll-to-top button after scrolling and returns to the top', async () => {
    const user = userEvent.setup()
    const scrollTo = vi.fn()
    window.scrollTo = scrollTo as typeof window.scrollTo
    renderWithProviders(<LayoutRoutes />)
    expect(screen.queryByRole('button', { name: 'উপরে যান' })).not.toBeInTheDocument()
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 500 })
    window.dispatchEvent(new Event('scroll'))
    await user.click(await screen.findByRole('button', { name: 'উপরে যান' }))
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })
})
