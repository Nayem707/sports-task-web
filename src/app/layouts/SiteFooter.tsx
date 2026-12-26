import { Link } from 'react-router-dom'
import { FaFacebookF, FaYoutube } from 'react-icons/fa'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { paths } from '@/shared/config/routes'
import { Icon } from '@/shared/ui/Icon'

const footerLinkClass =
  'inline-flex items-center gap-2 text-sm text-white/60 no-underline transition-colors hover:text-white'
const bottomLinkClass = 'text-xs text-white/60 no-underline transition-colors hover:text-white'
const socialIconClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white no-underline transition-colors hover:bg-white/10'

const importantLinks = [
  { to: paths.home, key: 'nav.home' },
  { to: paths.about, key: 'nav.about' },
  { to: paths.sports, key: 'nav.sports' },
  { to: paths.events, key: 'nav.events' },
  { to: paths.contact, key: 'nav.contact' },
] as const

export function SiteFooter() {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="flex w-full flex-col justify-end overflow-hidden bg-navy px-4 pt-20 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-wrap justify-between gap-y-12 lg:gap-x-8">
          <div className="flex w-full flex-col items-start text-left md:w-[45%] lg:w-[35%]">
            <Link to={paths.home} className="inline-flex no-underline" aria-label={t('site.name')}>
              <img src="/images/logo-01.png" alt="" width={100} height={100} className="h-16 w-auto" />
            </Link>
            <div className="mt-8 h-0.5 w-full max-w-52 bg-linear-to-r from-green-800 to-green-400/0" />
            <p className="mt-6 max-w-[350px] text-sm leading-relaxed text-white/60">{t('home.heroLead')}</p>
          </div>

          <nav className="flex w-[45%] flex-col items-start text-left md:w-[45%] lg:w-[15%]" aria-label={t('home.importantLinks')}>
            <h3 className="text-sm font-medium text-white">{t('home.importantLinks')}</h3>
            <div className="mt-6 flex flex-col gap-2">
              {importantLinks.map((link) => (
                <Link key={link.to} to={link.to} className={footerLinkClass}>
                  {t(link.key)}
                </Link>
              ))}
            </div>
          </nav>

          <nav className="flex w-[45%] flex-col items-start text-left md:w-[45%] lg:w-[15%]" aria-label={t('home.socialLinks')}>
            <h3 className="text-sm font-medium text-white">{t('home.socialLinks')}</h3>
            <div className="mt-6 flex flex-col gap-2">
              <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                <FaFacebookF className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {t('home.facebook')}
              </a>
              <a href={siteConfig.youtube} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                <FaYoutube className="h-4 w-4 shrink-0" aria-hidden="true" />
                {t('home.youtube')}
              </a>
              <a href={siteConfig.officialSite} target="_blank" rel="noopener noreferrer" className={footerLinkClass}>
                <Icon name="globe" className="h-4 w-4 shrink-0" />
                {t('home.officialWebsite')}
              </a>
            </div>
          </nav>

          <div className="mt-4 flex w-full flex-col items-start text-left md:mt-0 md:w-[45%] lg:w-[25%]">
            <h3 className="text-sm font-medium text-white">{t('home.contactTitle')}</h3>
            <p className="mt-4 flex max-w-80 items-start gap-2 text-sm leading-relaxed text-white/60">
              <Icon name="location" className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{t('site.address')}</span>
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-flex items-center gap-2 text-sm text-white/60 no-underline hover:text-white"
            >
              <Icon name="contact" className="h-4 w-4 shrink-0" />
              {siteConfig.email}
            </a>
            <div className="mt-4 flex h-13 w-full max-w-80 items-center gap-2 overflow-hidden rounded-full border border-white/20">
              <a
                href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}
                className="inline-flex min-w-0 flex-1 items-center gap-2 pl-4 text-sm whitespace-nowrap text-white/60 no-underline hover:text-white"
              >
                <Icon name="phone" className="h-4 w-4 shrink-0" />
                {siteConfig.phone}
              </a>
              <Link
                to={paths.contact}
                className="mr-1.5 inline-flex h-10 shrink-0 items-center rounded-full bg-linear-to-b from-primary-dark to-primary px-4 text-sm text-white no-underline transition hover:opacity-90 active:scale-95"
              >
                {t('nav.contact')}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 mb-4 h-0.5 w-full bg-linear-to-r from-green-800/0 via-green-900 to-green-800/0" />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2 gap-y-4 pr-16 sm:pr-20 pb-4 md:pb-8">
          <p className="text-xs text-white/60">{t('home.copyright', { year })}</p>
          <div className="flex items-center gap-2">
            <a
              href={siteConfig.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('home.facebook')}
              className={socialIconClass}
            >
              <FaFacebookF className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('home.youtube')}
              className={socialIconClass}
            >
              <FaYoutube className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <div className="flex items-center gap-6 text-right">
            <Link to={paths.contact} className={bottomLinkClass}>
              {t('nav.contact')}
            </Link>
            <div className="h-4 w-px bg-white/20" />
            <a href={siteConfig.officialSite} target="_blank" rel="noopener noreferrer" className={bottomLinkClass}>
              {t('home.officialWebsite')}
            </a>
          </div>
        </div>

        {/* <div className="mt-6 flex w-full justify-center md:mt-12 md:mb-[-0.5%]">
          <p
            aria-hidden="true"
            className="pointer-events-none text-center text-[clamp(4.5rem,19.5vw,25rem)] leading-[0.70] font-extrabold tracking-tighter text-zinc-900 select-none"
          >
            BKSP
          </p>
        </div> */}
      </div>
    </footer>
  )
}
