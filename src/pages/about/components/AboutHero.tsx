import { Link } from 'react-router-dom'
import { Icon } from '@/shared/ui/Icon'

type Props = {
  intro: string
  address: string
  viewEvents: string
  studentLogin: string
}

export function AboutHero({ intro, address, viewEvents, studentLogin }: Props) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="h-1.5 bg-gradient-to-r from-primary via-primary/70 to-navy" />
      <div className="p-6 sm:p-8">
        <div className="prose-portal max-w-3xl">
          <p className="text-base leading-relaxed text-slate-700">{intro}</p>
        </div>

        <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
          <Icon name="location" className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
          <span>{address}</span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
            {viewEvents}
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <Icon name="login" className="h-4 w-4" aria-hidden="true" />
            {studentLogin}
          </Link>
        </div>
      </div>
    </section>
  )
}
