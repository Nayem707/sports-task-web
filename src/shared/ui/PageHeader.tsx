import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FadeIn } from '@/shared/ui/Motion'

export function Breadcrumb({ items }: { items: Array<{ label: string; to?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm">
      <ol className="flex flex-wrap gap-2 text-muted">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.to ? (
              <Link to={item.to} className="underline">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHeader({
  title,
  lead,
  actions,
  icon,
}: {
  title: string
  lead?: string
  actions?: ReactNode
  icon?: ReactNode
}) {
  return (
    <FadeIn>
      <header className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="flex items-start gap-3">
          {icon}
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">{title}</h1>
            {lead ? <p className="mt-2 max-w-3xl text-muted">{lead}</p> : null}
          </div>
        </div>
        {actions}
      </header>
    </FadeIn>
  )
}
