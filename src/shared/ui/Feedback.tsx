import type { ReactNode } from 'react'
import { Button } from '@/shared/ui/Button'
import { HoverLift } from '@/shared/ui/Motion'

export function Skeleton({ className = 'h-24' }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-line/70 ${className}`} aria-hidden="true" />
}

export function PageSkeleton({ label }: { label: string }) {
  return (
    <div className="container-page space-y-4 py-10" role="status" aria-live="polite" aria-label={label}>
      <Skeleton className="h-10 w-2/3" />
      <Skeleton className="h-40" />
      <Skeleton className="h-40" />
    </div>
  )
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center">
      <h2 className="text-xl font-bold text-navy">{title}</h2>
      <p className="mt-2 text-muted">{body}</p>
    </div>
  )
}

export function ErrorState({
  title,
  body,
  retryLabel,
  onRetry,
}: {
  title: string
  body: string
  retryLabel: string
  onRetry?: () => void
}) {
  return (
    <div className="rounded-2xl border border-danger/30 bg-white p-8" role="alert">
      <h2 className="text-xl font-bold text-danger">{title}</h2>
      <p className="mt-2 text-muted">{body}</p>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  )
}

export function Alert({
  tone = 'info',
  title,
  children,
}: {
  tone?: 'info' | 'success' | 'warning' | 'danger'
  title?: string
  children: ReactNode
}) {
  const tones = {
    info: 'border-navy/20 bg-navy-soft text-navy',
    success: 'border-success/20 bg-success-soft text-success',
    warning: 'border-warning/20 bg-warning-soft text-warning',
    danger: 'border-danger/20 bg-danger-soft text-danger',
  }
  return (
    <div className={`rounded-xl border p-4 ${tones[tone]}`} role={tone === 'danger' ? 'alert' : 'status'}>
      {title ? <p className="font-bold">{title}</p> : null}
      <div className={title ? 'mt-1' : undefined}>{children}</div>
    </div>
  )
}

export function Badge({
  children,
  tone = 'navy',
}: {
  children: ReactNode
  tone?: 'navy' | 'success' | 'warning' | 'danger'
}) {
  const tones = {
    navy: 'bg-navy-soft text-navy',
    success: 'bg-success-soft text-success',
    warning: 'bg-warning-soft text-warning',
    danger: 'bg-danger-soft text-danger',
  }
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <HoverLift className="h-full">
      <article className={`h-full rounded-2xl border border-line bg-white p-5 shadow-[var(--shadow-card)] ${className}`}>
        {children}
      </article>
    </HoverLift>
  )
}
