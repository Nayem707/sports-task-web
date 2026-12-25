import { Link } from 'react-router-dom'
import { useLocale } from '../../i18n/hooks/useLocale'
import { siteConfig } from '../../shared/config/site'
import { paths } from '../router/paths'

export function SiteFooter() {
  const { t } = useLocale()
  return (
    <footer className="no-print mt-16 bg-navy text-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{siteConfig.shortName}</p>
          <p className="mt-2 text-white/80">{t('site.name')}</p>
          <p className="mt-2 text-sm text-white/80">{t('site.address')}</p>
        </div>
        <div>
          <p className="font-bold">{t('home.quickActions')}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link className="text-white underline" to={paths.events}>
                {t('nav.events')}
              </Link>
            </li>
            <li>
              <Link className="text-white underline" to={paths.applicationLookup}>
                {t('nav.downloadCopy')}
              </Link>
            </li>
            <li>
              <Link className="text-white underline" to={paths.complain}>
                {t('nav.complain')}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold">{t('nav.contact')}</p>
          <p className="mt-2 text-sm">
            <a className="text-white underline" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
          </p>
          <p className="text-sm">{siteConfig.phone}</p>
          <p className="mt-3 text-sm text-white/80">
            <a className="text-white underline" href={siteConfig.officialSite}>
              bksp.gov.bd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
