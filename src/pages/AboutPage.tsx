import { Link } from 'react-router-dom'
import { useLocale } from '../i18n/hooks/useLocale'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Icon, IconBadge, type IconName } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

export default function AboutPage() {
  const { t } = useLocale(['about', 'common'])
  useDocumentTitle(`${t('nav.about', { ns: 'common' })} | BKSP`)

  const stats: Array<{ value: string; label: string; icon: IconName }> = [
    { value: t('stats.established.value'), label: t('stats.established.label'), icon: 'events' },
    { value: t('stats.sports.value'), label: t('stats.sports.label'), icon: 'sport' },
    { value: t('stats.education.value'), label: t('stats.education.label'), icon: 'school' },
    { value: t('stats.campus.value'), label: t('stats.campus.label'), icon: 'location' },
  ]

  const pillars: Array<{ title: string; body: string; icon: IconName }> = [
    { title: t('mission.title'), body: t('mission.body'), icon: 'target' },
    { title: t('vision.title'), body: t('vision.body'), icon: 'star' },
    { title: t('values.title'), body: t('values.body'), icon: 'shield' },
  ]

  const programs: Array<{ title: string; body: string; icon: IconName }> = [
    { title: t('programs.talent.title'), body: t('programs.talent.body'), icon: 'apply' },
    { title: t('programs.training.title'), body: t('programs.training.body'), icon: 'sport' },
    { title: t('programs.education.title'), body: t('programs.education.body'), icon: 'school' },
    { title: t('programs.courses.title'), body: t('programs.courses.body'), icon: 'copy' },
  ]

  const timeline = [
    { year: t('timeline.foundation.year'), title: t('timeline.foundation.title'), body: t('timeline.foundation.body') },
    { year: t('timeline.growth.year'), title: t('timeline.growth.title'), body: t('timeline.growth.body') },
    { year: t('timeline.today.year'), title: t('timeline.today.title'), body: t('timeline.today.body') },
  ]

  const facilities = [
    t('facilities.hostels'),
    t('facilities.grounds'),
    t('facilities.gym'),
    t('facilities.academic'),
    t('facilities.medical'),
    t('facilities.canteen'),
  ]

  return (
    <div className="container-page py-10">
      <PageHeader icon={<IconBadge name="about" />} title={t('nav.about', { ns: 'common' })} />

      <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-1.5 bg-gradient-to-r from-primary via-primary/70 to-navy" />
        <div className="p-6 sm:p-8">
          <div className="prose-portal max-w-3xl">
            <p className="text-base leading-relaxed text-slate-700">{t('intro')}</p>
          </div>

          <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
            <Icon name="location" className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span>{t('site.address', { ns: 'common' })}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
              {t('viewEvents')}
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Icon name="login" className="h-4 w-4" aria-hidden="true" />
              {t('studentLogin')}
            </Link>
          </div>
        </div>
      </section>

      <section aria-label={t('factsLabel')} className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
            <Icon name={s.icon} className="mx-auto h-6 w-6 text-primary" />
            <div className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">{s.value}</div>
            <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <SectionHeading icon="about" title={t('pillarsTitle')} />
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <article
              key={p.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:shadow-md"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon name={p.icon} className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading icon="target" title={t('programsTitle')} />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {programs.map((p) => (
            <article
              key={p.title}
              className="flex gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-primary hover:shadow-md"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Icon name={p.icon} className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-base font-bold text-navy">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{p.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <SectionHeading icon="events" title={t('historyTitle')} />
        <ol className="mt-4 space-y-5 border-l-2 border-slate-200 pl-5">
          {timeline.map((item) => (
            <li key={item.title} className="relative">
              <span
                className="absolute -left-[1.6rem] top-1.5 flex h-3 w-3 rounded-full bg-primary ring-4 ring-white"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-white">{item.year}</span>
                <h3 className="text-base font-bold text-navy">{item.title}</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-10">
        <SectionHeading icon="location" title={t('facilitiesTitle')} />
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => (
            <li
              key={facility}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <Icon name="check" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {facility}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy text-2xl font-bold text-white"
            aria-hidden="true"
          >
            {t('director.initials')}
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
              <Icon name="login" className="h-6 w-6 text-primary" aria-hidden="true" />
              {t('director.title')}
            </h2>
            <p className="mt-1 text-base font-semibold text-slate-800">{t('director.name')}</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{t('director.body')}</p>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-2xl bg-navy p-6 text-center text-white sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">{t('cta.title')}</h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200">{t('cta.body')}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
            {t('cta.apply')}
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <Icon name="contact" className="h-4 w-4" aria-hidden="true" />
            {t('cta.contact')}
          </Link>
        </div>
      </section>
    </div>
  )
}

function SectionHeading({ icon, title }: { icon: IconName; title: string }) {
  return (
    <h2 className="flex items-center gap-2 text-xl font-bold text-navy sm:text-2xl">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon name={icon} className="h-5 w-5" aria-hidden="true" />
      </span>
      {title}
    </h2>
  )
}
