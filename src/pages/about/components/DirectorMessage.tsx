import { Icon } from '@/shared/ui/Icon'

type Props = {
  title: string
  name: string
  body: string
}

export function DirectorMessage({ title, name, body }: Props) {
  return (
    <section className="mt-10">
      <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-start sm:p-8">
        <img
          src="/images/director-general.png"
          alt={name}
          width={450}
          height={570}
          className="h-40 w-32 shrink-0 rounded-xl object-cover object-top shadow-sm"
        />
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
            <Icon name="login" className="h-6 w-6 text-primary" aria-hidden="true" />
            {title}
          </h2>
          <p className="mt-1 text-base font-semibold text-slate-800">{name}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{body}</p>
        </div>
      </div>
    </section>
  )
}
