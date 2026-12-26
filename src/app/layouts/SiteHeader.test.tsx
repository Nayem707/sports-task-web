import { screen, waitFor, within } from '@testing-library/react'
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
    await user.click(within(nav).getByRole('button', { name: 'Admission menu' }))
    expect(within(nav).getByRole('link', { name: 'Download Applicant Copy' })).toHaveAttribute(
      'href',
      '/application/copy',
    )
    await user.click(within(nav).getByRole('button', { name: 'Updates menu' }))
    expect(within(nav).getByRole('link', { name: 'Results' })).toHaveAttribute('href', '/results')
    expect(within(nav).getByRole('link', { name: 'Gallery' })).toHaveAttribute('href', '/gallery')
  })

  it('marks admission active on the application page without marking updates', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />, '/events/apply/admission-2027')
    await user.selectOptions(await screen.findByLabelText('ভাষা'), 'en')
    const nav = await screen.findByRole('navigation', { name: 'Primary' })
    expect(within(nav).getByRole('link', { name: 'Admission' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Updates' })).not.toHaveAttribute('aria-current')
  })

  it('marks updates active on a non-admission event details page', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />, '/events/details/coaches-course-2026')
    await user.selectOptions(await screen.findByLabelText('ভাষা'), 'en')
    const nav = await screen.findByRole('navigation', { name: 'Primary' })
    expect(within(nav).getByRole('link', { name: 'Updates' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Admission' })).not.toHaveAttribute('aria-current')
  })

  it('opens the mobile menu from the three-dot button and closes it', async () => {
    const user = userEvent.setup()
    renderWithProviders(<SiteHeader />)
    await user.click(await screen.findByRole('button', { name: 'মেনু' }))
    const dialog = document.getElementById('mobile-nav-dialog')
    expect(dialog).toHaveAttribute('open')
    expect(await screen.findByRole('heading', { name: 'প্রধান মেনু' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'বন্ধ' }))
    await waitFor(() => {
      expect(dialog).not.toHaveAttribute('open')
    })

    await user.click(screen.getByRole('button', { name: 'মেনু' }))
    expect(dialog).toHaveAttribute('open')
    await user.click(dialog!)
    await waitFor(() => {
      expect(dialog).not.toHaveAttribute('open')
    })
  })

  it('shrinks the navigation logo after scrolling and keeps it small on a short scroll up', async () => {
    renderWithProviders(<SiteHeader />)
    const logo = document.querySelector('img[src="/images/logo-01.png"]')
    expect(logo).toHaveClass('h-14')
    expect(logo).not.toHaveClass('h-10')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 80 })
    window.dispatchEvent(new Event('scroll'))
    await waitFor(() => {
      expect(logo).toHaveClass('h-10')
    })

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 16 })
    window.dispatchEvent(new Event('scroll'))
    expect(logo).toHaveClass('h-10')

    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 })
    window.dispatchEvent(new Event('scroll'))
    await waitFor(() => {
      expect(logo).toHaveClass('h-14')
    })
  })

  it('shows Bangla labels for the current header items', async () => {
    renderWithProviders(<SiteHeader />)
    const nav = await screen.findByRole('navigation', { name: 'প্রধান' })
    expect(within(nav).getByRole('link', { name: 'হোম' })).toHaveAttribute('href', '/')
    expect(within(nav).getByRole('link', { name: 'বিকেএসপি পরিচিতি' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'ক্রীড়া ও প্রশিক্ষণ' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'ভর্তি' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'আপডেট' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'গ্যালারি' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'যোগাযোগ' })).toBeInTheDocument()
  })
})
