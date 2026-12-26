import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'
import { FadeIn } from '@/shared/ui/Motion'
import { IconBadge, type IconName } from '@/shared/ui/Icon'

export function HomeSection({
  id,
  title,
  lead,
  action,
  children,
  icon,
  tone = 'plain',
}: {
  id: string
  title: string
  lead?: string
  action?: ReactNode
  children: ReactNode
  icon?: IconName
  tone?: 'plain' | 'tint'
}) {
  return (
    <section id={id} className={cn('scroll-mt-36', tone === 'tint' && 'bg-primary-soft/70')}>
      <FadeIn className="container-page py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <h2 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              {icon ? <IconBadge name={icon} /> : null}
              {title}
            </h2>
            {lead ? <p className={cn('mt-2 text-base leading-relaxed text-muted', icon && 'sm:pl-[3.25rem]')}>{lead}</p> : null}
          </div>
          {action}
        </div>
        {children}
      </FadeIn>
    </section>
  )
}
