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
    <HomeSection id="contact" title={t('home.contactTitle')}>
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
          <p className="mt-3 text-sm text-muted">
            {t('pages.admissionHelp')}: {siteConfig.admissionPhone}
          </p>
          <ButtonLink to={paths.contact} variant="secondary" className="mt-6">
            {t('nav.contact')}
          </ButtonLink>
        </div>
        <nav className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]" aria-label={t('home.usefulLinks')}>
          <h3 className="font-bold text-navy">{t('home.usefulLinks')}</h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to={paths.about}>{t('nav.about')}</Link>
            </li>
            <li>
              <Link to={paths.sports}>{t('nav.sports')}</Link>
            </li>
            <li>
              <Link to={paths.gallery}>{t('nav.gallery')}</Link>
            </li>
            <li>
              <a href={siteConfig.officialSite}>{t('home.officialWebsite')}</a>
            </li>
          </ul>
        </nav>
        <nav className="rounded-2xl border border-line bg-white p-6 shadow-[var(--shadow-card)]" aria-label={t('home.portals')}>
          <h3 className="font-bold text-navy">{t('home.portals')}</h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to={paths.login}>{t('home.applicantLogin')}</Link>
            </li>
            <li>
              <Link to={paths.applicationLookup}>{t('nav.downloadApplicantCopy')}</Link>
            </li>
            <li>
              <Link to={paths.paymentLookup}>{t('nav.makePayment')}</Link>
            </li>
            <li>
              <Link to={paths.results}>{t('nav.results')}</Link>
            </li>
            <li>
              <Link to={paths.complain}>{t('home.complaintPortal')}</Link>
            </li>
          </ul>
        </nav>
      </div>
    </HomeSection>
  )
}
