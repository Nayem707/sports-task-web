import { Link } from 'react-router-dom'
import { siteConfig } from '../../shared/config/site'
import { useLocale } from '../providers/LocaleProvider'
import { paths } from '../router/paths'

export function SiteFooter() {
  const { locale, tx } = useLocale()
  return (
    <footer className="no-print mt-16 bg-navy text-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-3">
        <div>
          <p className="text-lg font-bold">{siteConfig.shortName}</p>
          <p className="mt-2 text-white/80">
            {locale === 'bn' ? siteConfig.nameBn : siteConfig.nameEn}
          </p>
          <p className="mt-2 text-sm text-white/80">
            {locale === 'bn' ? siteConfig.addressBn : siteConfig.addressEn}
          </p>
        </div>
        <div>
          <p className="font-bold">{tx('quickActions')}</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link className="text-white underline" to={paths.events}>
                {tx('events')}
              </Link>
            </li>
            <li>
              <Link className="text-white underline" to={paths.applicationLookup}>
                {tx('downloadCopy')}
              </Link>
            </li>
            <li>
              <Link className="text-white underline" to={paths.complain}>
                {tx('complain')}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold">{tx('contact')}</p>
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
