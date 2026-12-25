import { Link } from 'react-router-dom'
import { useLocale } from '../app/providers/LocaleProvider'
import { siteConfig } from '../shared/config/site'
import { useDocumentTitle } from '../shared/hooks/useDocumentTitle'
import { Icon, IconBadge, type IconName } from '../shared/ui/Icon'
import { PageHeader } from '../shared/ui/PageHeader'

type Stat = { value: string; label: string; icon: IconName }
type Pillar = { title: string; body: string; icon: IconName }
type Program = { title: string; body: string; icon: IconName }
type TimelineEntry = { year: string; title: string; body: string }

export default function AboutPage() {
  const { locale, tx } = useLocale()
  const isBn = locale === 'bn'
  useDocumentTitle(`${tx('about')} | BKSP`)

  const stats: Stat[] = [
    { value: isBn ? '১৯৮৬' : '1986', label: isBn ? 'প্রতিষ্ঠাকাল' : 'Established', icon: 'events' },
    { value: isBn ? '৮+' : '8+', label: isBn ? 'ক্রীড়া শাখা' : 'Sports Disciplines', icon: 'sport' },
    { value: isBn ? 'স্নাতক' : 'Graduate', label: isBn ? 'সর্বোচ্চ শিক্ষা স্তর' : 'Highest Education Level', icon: 'school' },
    { value: isBn ? 'জাতীয়' : 'National', label: isBn ? 'ক্যাম্পাস নেটওয়ার্ক' : 'Campus Network', icon: 'location' },
  ]

  const pillars: Pillar[] = [
    {
      title: isBn ? 'আমাদের লক্ষ্য' : 'Our Mission',
      body: isBn
        ? 'প্রতিভাবান খেলোয়াড় শনাক্ত করে বিজ্ঞানভিত্তিক প্রশিক্ষণ ও মানসম্মত শিক্ষার মাধ্যমে জাতীয় ক্রীড়া মান উন্নয়ন করা।'
        : 'To identify talented athletes and raise national sporting standards through science-based training and quality education.',
      icon: 'target',
    },
    {
      title: isBn ? 'আমাদের দৃষ্টিভঙ্গি' : 'Our Vision',
      body: isBn
        ? 'একটি আধুনিক, অন্তর্ভুক্তিমূলক ও টেকসই ক্রীড়া শিক্ষা প্রতিষ্ঠান হিসেবে দেশের ক্রীড়াঙ্গনে অগ্রণী ভূমিকা পালন করা।'
        : 'To be a leading, modern, inclusive, and sustainable sports education institution for the nation.',
      icon: 'star',
    },
    {
      title: isBn ? 'আমাদের মূল্যবোধ' : 'Our Values',
      body: isBn
        ? 'শৃঙ্খলা, নিষ্ঠা, নৈতিকতা, অন্তর্ভুক্তি ও দেশপ্রেম — প্রতিটি প্রশিক্ষণ ও শিক্ষা কার্যক্রমে এই মূল্যবোধ ধারণ করা হয়।'
        : 'Discipline, dedication, integrity, inclusion, and patriotism — embedded in every training and academic activity.',
      icon: 'shield',
    },
  ]

  const programs: Program[] = [
    {
      title: isBn ? 'প্রতিভা শনাক্তকরণ' : 'Talent Identification',
      body: isBn
        ? 'বিভাগীয় ট্রায়াল ও বাছাই প্রক্রিয়ার মাধ্যমে সারাদেশ থেকে উদীয়মান খেলোয়াড় নির্বাচন।'
        : 'Nationwide selection of emerging athletes through divisional trials and structured scouting.',
      icon: 'apply',
    },
    {
      title: isBn ? 'নিবিড় ক্রীড়া প্রশিক্ষণ' : 'Intensive Sports Training',
      body: isBn
        ? 'অভিজ্ঞ কোচের তত্ত্বাবধানে আধুনিক সুবিধা ও বিজ্ঞানভিত্তিক পদ্ধতিতে দৈনন্দিন প্রশিক্ষণ।'
        : 'Daily training under experienced coaches using modern facilities and science-based methods.',
      icon: 'sport',
    },
    {
      title: isBn ? 'সাধারণ শিক্ষা' : 'General Education',
      body: isBn
        ? 'ক্রীড়া প্রশিক্ষণের পাশাপাশি স্নাতক পর্যায় পর্যন্ত সাধারণ শিক্ষার সুযোগ।'
        : 'General education up to graduate level alongside athletic training.',
      icon: 'school',
    },
    {
      title: isBn ? 'কোচিং ও পেশাগত কোর্স' : 'Coaching & Professional Courses',
      body: isBn
        ? 'স্পোর্টস কোচিং ডিপ্লোমা, স্পোর্টস সায়েন্স ও আত্মরক্ষামূলক প্রশিক্ষণ।'
        : 'Diploma in sports coaching, sports science, and self-defense training.',
      icon: 'copy',
    },
  ]

  const timeline: TimelineEntry[] = [
    {
      year: isBn ? '১৯৮৬' : '1986',
      title: isBn ? 'প্রতিষ্ঠা' : 'Foundation',
      body: isBn
        ? 'জাতীয় ক্রীড়া প্রতিভা বিকাশের লক্ষ্যে বাংলাদেশ ক্রীড়া শিক্ষা প্রতিষ্ঠান প্রতিষ্ঠিত হয়।'
        : 'Bangladesh Krira Shikkha Protishtan was established to develop national sporting talent.',
    },
    {
      year: isBn ? 'সম্প্রসারণ' : 'Growth',
      title: isBn ? 'আঞ্চলিক ক্যাম্পাস' : 'Regional Campuses',
      body: isBn
        ? 'সারাদেশে আঞ্চলিক ক্যাম্পাস ও কেন্দ্রের মাধ্যমে প্রশিক্ষণ ও বাছাই কার্যক্রম বিস্তৃত হয়।'
        : 'Training and scouting expanded across the country through regional campuses and centers.',
    },
    {
      year: isBn ? 'বর্তমান' : 'Today',
      title: isBn ? 'আধুনিক ক্রীড়া শিক্ষা' : 'Modern Sports Education',
      body: isBn
        ? 'বিজ্ঞানভিত্তিক প্রশিক্ষণ, ডিজিটাল সেবা ও পেশাগত কোর্সের মাধ্যমে কার্যক্রম পরিচালিত হচ্ছে।'
        : 'Operations now combine science-based training, digital services, and professional courses.',
    },
  ]

  const facilities: string[] = [
    isBn ? 'আবাসিক হোস্টেল' : 'Residential hostels',
    isBn ? 'প্রশিক্ষণ মাঠ ও ট্র্যাক' : 'Training grounds & tracks',
    isBn ? 'জিমনেশিয়াম ও সুইমিং পুল' : 'Gymnasium & swimming pool',
    isBn ? 'একাডেমিক ভবন ও লাইব্রেরি' : 'Academic buildings & library',
    isBn ? 'চিকিৎসা ও পুনর্বাসন সুবিধা' : 'Medical & rehabilitation facilities',
    isBn ? 'ক্যান্টিন ও কমন রুম' : 'Canteen & common rooms',
  ]

  return (
    <div className="container-page py-10">
      <PageHeader icon={<IconBadge name="about" />} title={tx('about')} />

      {/* Hero / intro */}
      <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-1.5 bg-gradient-to-r from-primary via-primary/70 to-navy" />
        <div className="p-6 sm:p-8">
          <div className="prose-portal max-w-3xl">
            <p className="text-base leading-relaxed text-slate-700">
              {isBn
                ? 'বাংলাদেশ ক্রীড়া শিক্ষা প্রতিষ্ঠান দেশের উদীয়মান ও প্রতিভাবান খেলোয়াড়দের বাছাই করে বিজ্ঞানভিত্তিক নিবিড় প্রশিক্ষণ এবং স্নাতক পর্যায় পর্যন্ত সাধারণ শিক্ষার সুযোগ দেয়।'
                : 'Bangladesh Krira Shikkha Protishtan identifies emerging athletes, provides science-based intensive training, and offers general education up to graduate level.'}
            </p>
          </div>

          <div className="mt-4 flex items-start gap-2 text-sm text-slate-600">
            <Icon name="location" className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
            <span>{isBn ? siteConfig.addressBn : siteConfig.addressEn}</span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
              {isBn ? 'ভর্তি ও ইভেন্ট দেখুন' : 'View Admissions & Events'}
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <Icon name="login" className="h-4 w-4" aria-hidden="true" />
              {isBn ? 'শিক্ষার্থী লগইন' : 'Student Login'}
            </Link>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section
        aria-label={isBn ? 'প্রধান তথ্য' : 'Key facts'}
        className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm"
          >
            <Icon name={s.icon} className="mx-auto h-6 w-6 text-primary" />
            <div className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">{s.value}</div>
            <div className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{s.label}</div>
          </div>
        ))}
      </section>

      {/* Mission / Vision / Values */}
      <section className="mt-10">
        <SectionHeading icon="about" title={isBn ? 'মিশন, ভিশন ও মূল্যবোধ' : 'Mission, Vision & Values'} />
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

      {/* What we do */}
      <section className="mt-10">
        <SectionHeading icon="target" title={isBn ? 'আমরা যা করি' : 'What We Do'} />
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

      {/* History timeline */}
      <section className="mt-10">
        <SectionHeading icon="events" title={isBn ? 'ইতিহাস ও অগ্রযাত্রা' : 'History & Journey'} />
        <ol className="mt-4 space-y-5 border-l-2 border-slate-200 pl-5">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span
                className="absolute -left-[1.6rem] top-1.5 flex h-3 w-3 rounded-full bg-primary ring-4 ring-white"
                aria-hidden="true"
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-navy px-2.5 py-0.5 text-xs font-semibold text-white">
                  {t.year}
                </span>
                <h3 className="text-base font-bold text-navy">{t.title}</h3>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{t.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Facilities */}
      <section className="mt-10">
        <SectionHeading icon="location" title={isBn ? 'সুবিধাসমূহ' : 'Facilities'} />
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <li
              key={f}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <Icon name="check" className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </section>

      {/* Director General */}
      <section className="mt-10">
        <div className="flex flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-navy text-2xl font-bold text-white"
            aria-hidden="true"
          >
            {isBn ? 'সা' : 'MS'}
          </div>
          <div>
            <h2 className="flex items-center gap-2 text-xl font-bold text-navy">
              <Icon name="login" className="h-6 w-6 text-primary" aria-hidden="true" />
              {isBn ? 'মহাপরিচালকের বাণী' : "Director General's Message"}
            </h2>
            <p className="mt-1 text-base font-semibold text-slate-800">
              {isBn
                ? 'ব্রিগেডিয়ার জেনারেল মোহাম্মদ সাইফ উল্লাহ, এনডিসি, পিএসসি'
                : 'Brigadier General Mohammad Saif Ullah, NDC, PSC'}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {isBn
                ? 'আমাদের লক্ষ্য হলো প্রতিটি প্রতিভাবান শিক্ষার্থীকে নিরাপদ, শৃঙ্খলাপূর্ণ ও অনুপ্রেরণামূলক পরিবেশে সর্বোচ্চ সম্ভাবনা বিকশিত করার সুযোগ দেওয়া।'
                : 'Our goal is to give every talented student the opportunity to reach their full potential in a safe, disciplined, and inspiring environment.'}
            </p>
          </div>
        </div>
      </section>

      {/* CTA banner */}
      <section className="mt-10 rounded-2xl bg-navy p-6 text-center text-white sm:p-8">
        <h2 className="text-xl font-bold sm:text-2xl">
          {isBn ? 'আপনি কি ভর্তি হতে আগ্রহী?' : 'Interested in joining BKSP?'}
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-slate-200">
          {isBn
            ? 'চলমান ভর্তি ট্রায়াল ও ইভেন্টের তথ্য দেখুন এবং অনলাইনে আবেদন করুন।'
            : 'Explore ongoing admission trials and events, and apply online.'}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <Icon name="apply" className="h-4 w-4" aria-hidden="true" />
            {isBn ? 'ভর্তি আবেদন' : 'Apply for Admission'}
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy"
          >
            <Icon name="contact" className="h-4 w-4" aria-hidden="true" />
            {isBn ? 'যোগাযোগ করুন' : 'Contact Us'}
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