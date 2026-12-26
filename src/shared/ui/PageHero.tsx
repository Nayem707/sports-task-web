import type { ReactNode } from 'react'
import { FadeIn } from '@/shared/ui/Motion'

export function PageHero({
  title,
  lead,
  image = '/images/hero02.jpeg',
  icon,
  actions,
}: {
  title: string
  lead?: string
  image?: string
  icon?: ReactNode
  actions?: ReactNode
}) {
  return (
    <header className="relative isolate overflow-hidden bg-transparent text-white">
      <img src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-navy/80 md:bg-transparent" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-navy from-15% via-navy/85 via-50% to-navy/25 md:block" />
      <div className="container-page relative flex min-h-[22rem] items-center py-16 sm:min-h-[26rem] md:min-h-[28rem] md:py-20">
        <FadeIn className="max-w-3xl">
          <div className="flex items-start gap-3">
            {icon}
            <div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
              {lead ? <p className="mt-3 text-base leading-relaxed text-white/90 md:text-lg">{lead}</p> : null}
            </div>
          </div>
          {actions ? <div className="mt-6 flex flex-wrap gap-3">{actions}</div> : null}
        </FadeIn>
      </div>
    </header>
  )
}
