import { Component, Suspense, type ErrorInfo, type ReactNode } from 'react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { PageSkeleton } from '@/shared/ui/Feedback'

type Props = { children: ReactNode }
type State = { hasError: boolean }

function LocaleFallback() {
  const { t } = useLocale()
  return <PageSkeleton label={t('status.loading')} />
}

function LocaleErrorFallback() {
  const { t } = useLocale()
  return (
    <div className="container-page py-16" role="alert">
      <h1 className="text-2xl font-bold text-navy">{t('feedback.errorTitle')}</h1>
      <p className="mt-2 text-muted">{t('feedback.errorBody')}</p>
    </div>
  )
}

class LocaleErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error(error, info)
  }

  override render() {
    if (this.state.hasError) {
      return <LocaleErrorFallback />
    }
    return this.props.children
  }
}

export function LocaleBoundary({ children }: { children: ReactNode }) {
  return (
    <LocaleErrorBoundary>
      <Suspense fallback={<LocaleFallback />}>{children}</Suspense>
    </LocaleErrorBoundary>
  )
}
