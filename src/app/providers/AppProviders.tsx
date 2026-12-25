import type { ReactNode } from 'react'
import { LocaleBoundary } from '@/i18n/components/LocaleBoundary'
import { AuthProvider } from '@/app/providers/AuthProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LocaleBoundary>
      <AuthProvider>{children}</AuthProvider>
    </LocaleBoundary>
  )
}
