import { Component, type ErrorInfo, type ReactNode } from 'react'

type Props = { children: ReactNode }
type State = { hasError: boolean }

export class AppErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info)
  }

  override render() {
    if (this.state.hasError) {
      return (
        <main className="container-page py-16">
          <h1 className="text-3xl font-bold text-navy">Something went wrong</h1>
          <p className="mt-2 text-muted">Please refresh the page or return later.</p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-primary px-4 py-2 font-semibold text-white"
            onClick={() => window.location.assign('/')}
          >
            Back to home
          </button>
        </main>
      )
    }
    return this.props.children
  }
}
