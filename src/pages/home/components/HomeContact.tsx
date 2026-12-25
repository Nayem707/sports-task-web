import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { paths } from '@/shared/config/routes'
import { Icon } from '@/shared/ui/Icon'
import { ButtonLink } from '@/shared/ui/Button'
import { HomeSection } from './HomeSection'

export function HomeContact() {
  const { t } = useLocale()

  return (
    <HomeSection id="contact" title={t('home.contactTitle')} icon="contact">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]">
          <p className="flex items-start gap-3 text-navy">
            <Icon name="location" className="mt-1 h-5 w-5 shrink-0 text-primary" />
            <span>{t('site.address')}</span>
          </p>
          <p className="mt-4 flex items-center gap-3">
            <Icon name="phone" className="h-5 w-5 shrink-0 text-primary" />
            <a href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}>{siteConfig.phone}</a>
          </p>
          <p className="mt-3 flex items-center gap-3">
            <Icon name="contact" className="h-5 w-5 shrink-0 text-primary" />
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
          </p>
          <p className="mt-3 flex items-center gap-3 text-sm text-muted">
            <Icon name="phone" className="h-5 w-5 shrink-0 text-primary" />
            <span>
              {t('pages.admissionHelp')}: {siteConfig.admissionPhone}
            </span>
          </p>
          <ButtonLink to={paths.contact} variant="secondary" className="mt-6">
            <Icon name="contact" />
            {t('nav.contact')}
          </ButtonLink>
        </div>
        <nav className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]" aria-label={t('home.usefulLinks')}>
          <h3 className="flex items-center gap-2 font-bold text-navy">
            <Icon name="about" className="h-5 w-5 text-primary" />
            {t('home.usefulLinks')}
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.about}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.about')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.sports}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.sports')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.gallery}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.gallery')}
              </Link>
            </li>
            <li>
              <a className="inline-flex items-center gap-1.5" href={siteConfig.officialSite}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('home.officialWebsite')}
              </a>
            </li>
          </ul>
        </nav>
        <nav className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]" aria-label={t('home.portals')}>
          <h3 className="flex items-center gap-2 font-bold text-navy">
            <Icon name="login" className="h-5 w-5 text-primary" />
            {t('home.portals')}
          </h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.login}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('home.applicantLogin')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.applicationLookup}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.downloadApplicantCopy')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.paymentLookup}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.makePayment')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.results}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('nav.results')}
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1.5" to={paths.complain}>
                <Icon name="chevronRight" className="h-4 w-4" />
                {t('home.complaintPortal')}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </HomeSection>
  )
}
