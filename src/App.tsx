import { RouterProvider } from 'react-router-dom'
import { AppErrorBoundary } from '@/app/providers/AppErrorBoundary'
import { AppProviders } from '@/app/providers/AppProviders'
import { router } from '@/app/router'

export default function App() {
  return (
    <AppErrorBoundary>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </AppErrorBoundary>
  )
}
