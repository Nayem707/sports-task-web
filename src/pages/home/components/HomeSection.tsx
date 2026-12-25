import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'

export function HomeSection({
  id,
  title,
  lead,
  action,
  children,
  tone = 'plain',
}: {
  id: string
  title: string
  lead?: string
  action?: ReactNode
  children: ReactNode
  tone?: 'plain' | 'tint'
}) {
  return (
    <section id={id} className={cn('scroll-mt-28', tone === 'tint' && 'bg-primary-soft/70')}>
      <div className="container-page py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">{title}</h2>
            {lead ? <p className="mt-2 text-base leading-relaxed text-muted">{lead}</p> : null}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  )
}
