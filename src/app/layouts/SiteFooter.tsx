import { Link } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { paths } from '@/shared/config/routes'
import { Icon } from '@/shared/ui/Icon'

const footerGroups = [
  {
    title: 'nav.mainMenu',
    links: [
      { to: paths.home, key: 'nav.home' },
      { to: paths.events, key: 'nav.events' },
      { to: paths.sports, key: 'nav.sports' },
      { to: paths.about, key: 'nav.about' },
      { to: paths.contact, key: 'nav.contact' },
    ],
  },
  {
    title: 'nav.events',
    links: [
      { to: paths.notices, key: 'nav.notices' },
      { to: paths.mediaResults, key: 'nav.media' },
      { to: paths.gallery, key: 'nav.gallery' },
    ],
  },
  {
    title: 'home.portals',
    links: [
      { to: paths.login, key: 'home.applicantLogin' },
      { to: paths.applicationLookup, key: 'nav.downloadApplicantCopy' },
      { to: paths.paymentLookup, key: 'nav.makePayment' },
      { to: paths.results, key: 'nav.results' },
    ],
  },
  {
    title: 'nav.registration',
    links: [
      { to: paths.organization, key: 'nav.organization' },
      { to: paths.recommendTalent, key: 'nav.recommendTalent' },
      { to: paths.addGame, key: 'nav.addNewGame' },
    ],
  },
] as const

export function SiteFooter() {
  const { t } = useLocale()
  const year = new Date().getFullYear()

  return (
    <footer className="no-print bg-primary-dark text-white">
      <div className="container-page grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{siteConfig.shortName}</p>
          <p className="mt-2 text-white/85">{t('site.name')}</p>
          <p className="mt-2 text-sm text-white/85">{t('site.address')}</p>
        </div>
        {footerGroups.map((group) => (
          <nav key={group.title} aria-label={t(group.title)}>
            <p className="font-bold">{t(group.title)}</p>
            <ul className="mt-2 space-y-1 text-sm">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link className="inline-flex items-center gap-1.5 text-white underline" to={link.to}>
                    <Icon name="chevronDoubleRight" className="h-3.5 w-3.5 shrink-0" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <p className="font-bold">{t('nav.contact')}</p>
          <p className="mt-2 text-sm">
            <a className="text-white underline" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </p>
          <p className="text-sm">{siteConfig.phone}</p>
          <p className="mt-3 text-sm text-white/85">
            <a className="text-white underline" href={siteConfig.officialSite}>
              bksp.gov.bd
            </a>
          </p>
          <p className="mt-3 text-sm">
            <Link className="inline-flex items-center gap-1.5 text-white underline" to={paths.complain}>
              <Icon name="chevronDoubleRight" className="h-3.5 w-3.5 shrink-0" />
              {t('nav.complain')}
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="container-page pt-4 pb-28 text-sm text-white/80 sm:pb-24">{t('home.copyright', { year })}</p>
      </div>
    </footer>
  )
}
