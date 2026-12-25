import { Link } from 'react-router-dom'
import { Icon } from '@/shared/ui/Icon'

type Props = {
  title: string
  body: string
  apply: string
  contact: string
}

export function AboutCta({ title, body, apply, contact }: Props) {
  return (
    <section className="mt-10 rounded-2xl bg-navy p-6 text-center text-white sm:p-8">
      <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200">{body}</p>
      <div className="mt-5 flex flex-wrap justify-center gap-3">
        <Link
          to="/events"
          className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
          {apply}
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
        >
          <Icon name="contact" className="h-4 w-4" aria-hidden="true" />
          {contact}
        </Link>
      </div>
    </section>
  )
}
