import type { ReactNode } from 'react'
import { AuthProvider } from './AuthProvider'
import { LocaleProvider } from './LocaleProvider'

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <AuthProvider>{children}</AuthProvider>
    </LocaleProvider>
  )
}
