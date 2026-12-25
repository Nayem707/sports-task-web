import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { Icon, type IconName } from '@/shared/ui/Icon'

const STEP_ICON_RULES: Array<{ match: string; icon: IconName }> = [
  { match: 'login', icon: 'login' },
  { match: 'log in', icon: 'login' },
  { match: 'লগইন', icon: 'login' },
  { match: 'user id', icon: 'login' },
  { match: 'userid', icon: 'login' },
  { match: 'ইউজার', icon: 'login' },
  { match: 'password', icon: 'shield' },
  { match: 'পাসওয়ার্ড', icon: 'shield' },
  { match: 'otp', icon: 'shield' },
  { match: 'ওটিপি', icon: 'shield' },
  { match: 'verify', icon: 'shield' },
  { match: 'ekpay', icon: 'pay' },
  { match: 'bkash', icon: 'pay' },
  { match: 'বিকাশ', icon: 'pay' },
  { match: 'nagad', icon: 'pay' },
  { match: 'নগদ', icon: 'pay' },
  { match: 'account', icon: 'bank' },
  { match: 'অ্যাকাউন্ট', icon: 'bank' },
  { match: 'bank', icon: 'bank' },
  { match: 'payment', icon: 'pay' },
  { match: 'পেমেন্ট', icon: 'pay' },
  { match: 'pay', icon: 'pay' },
  { match: 'পে বাটন', icon: 'pay' },
  { match: 'view', icon: 'eye' },
  { match: 'ভিউ', icon: 'eye' },
  { match: 'submit', icon: 'check' },
  { match: 'সাবমিট', icon: 'check' },
  { match: 'download', icon: 'download' },
  { match: 'upload', icon: 'upload' },
  { match: 'file', icon: 'upload' },
  { match: 'bkspds.gov.bd', icon: 'location' },
]

function iconForStep(step: string): IconName {
  const lower = step.toLowerCase()
  for (const rule of STEP_ICON_RULES) {
    if (lower.includes(rule.match.toLowerCase())) return rule.icon
  }
  return 'check'
}

export function HomeFeeGuide() {
  const { t } = useLocale()
  const steps = t('home.feeSteps').split(' >> ')
  const phone = siteConfig.accountsHelp
  const phoneHref = `tel:${phone}`
  const whatsappHref = `https://wa.me/88${phone.replaceAll('-', '')}`

  return (
    <section className="container-page py-6">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
        {/* Accent bar */}
        <div
          className="h-1.5 bg-gradient-to-r from-primary via-primary/70 to-gold"
          aria-hidden="true"
        />

        <div className="p-6 sm:p-8">
          {/* Header */}
          <header className="flex items-start gap-4">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
              aria-hidden="true"
            >
              <Icon name="pay" className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 className="text-2xl font-bold text-navy">{t('home.feeTitle')}</h2>
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-600">
                {t('home.feeLead')}
              </p>
            </div>
          </header>

          {/* Step journey */}
          <ol className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1
              const number = index + 1
              const icon = iconForStep(step)

              return (
                <li
                  key={`${number}-${step}`}
                  className={cn(
                    'group relative flex items-start gap-3 rounded-xl border p-4 transition duration-200',
                    isLast
                      ? 'border-primary bg-primary/5 shadow-sm ring-1 ring-primary/15'
                      : 'border-line bg-white hover:border-primary/40 hover:bg-paper hover:shadow-sm',
                  )}
                >
                  {/* Step badge */}
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition',
                      isLast
                        ? 'bg-primary text-white shadow-sm shadow-primary/30'
                        : 'bg-navy/5 text-navy group-hover:bg-primary group-hover:text-white',
                    )}
                    aria-hidden="true"
                  >
                    {isLast ? <Icon name="check" className="h-4 w-4" /> : number}
                  </span>

                  <div className="min-w-0 flex-1">
                    {/* Step meta: icon + label */}
                    <div className="flex items-center gap-1.5 text-primary">
                      <Icon name={icon} className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">
                        {isLast
                          ? t('home.feeFinishLabel', { defaultValue: 'Finish' })
                          : `${t('home.feeStepLabel', { defaultValue: 'Step' })} ${number}`}
                      </span>
                    </div>

                    {/* Step text */}
                    <p className="mt-1 text-sm font-medium leading-relaxed text-navy">{step}</p>
                  </div>
                </li>
              )
            })}
          </ol>

          {/* Help footer */}
          <div className="mt-7 flex flex-col gap-4 rounded-xl border border-line bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-primary shadow-sm"
                aria-hidden="true"
              >
                <Icon name="help" className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed text-slate-700">
                {t('home.feeHelp', { phone })}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 sm:shrink-0">
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-line transition hover:ring-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Icon name="phone" className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{phone}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                <Icon name="whatsapp" className="h-4 w-4" aria-hidden="true" />
                <span>{t('home.feeWhatsApp')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}