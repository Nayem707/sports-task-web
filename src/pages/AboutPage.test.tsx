import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderWithProviders } from '../test/render'
import AboutPage from './AboutPage'

describe('AboutPage', () => {
  it('renders Bangla about copy from the about namespace', async () => {
    renderWithProviders(<AboutPage />)
    expect(await screen.findByRole('heading', { name: 'পরিচিতি' })).toBeInTheDocument()
    expect(screen.getByText('আমাদের লক্ষ্য')).toBeInTheDocument()
  })
})
