import { useCallback, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { Button, ButtonLink } from '@/shared/ui/Button'
import { Dialog } from '@/shared/ui/Dialog'
import { useAuth } from '@/app/providers/AuthProvider'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'

const navItems = [
  { to: paths.home, key: 'home' as const, preload: pageImports.home },
  { to: paths.events, key: 'events' as const, preload: pageImports.events },
  { to: paths.notices, key: 'notices' as const, preload: pageImports.notices },
  { to: paths.sports, key: 'sports' as const, preload: pageImports.sports },
  { to: paths.gallery, key: 'gallery' as const, preload: pageImports.gallery },
  { to: paths.results, key: 'results' as const, preload: pageImports.results },
  { to: paths.mediaResults, key: 'media' as const, preload: pageImports.media },
  { to: paths.about, key: 'about' as const, preload: pageImports.about },
  { to: paths.contact, key: 'contact' as const, preload: pageImports.contact },
]

export function SiteHeader() {
  const { t, locale, setLocale, isBn } = useLocale()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const closeMenu = useCallback(() => setOpen(false), [])

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'rounded-md px-2 py-2 text-sm font-semibold no-underline',
      isActive ? 'bg-primary-soft text-primary' : 'text-navy hover:bg-navy-soft',
    )

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="bg-primary text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2 text-sm">
          <p className="max-w-full">{t('site.address')}</p>
          <p className="flex flex-wrap gap-3">
            <a className="text-white underline" href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </a>
            <a className="text-white underline" href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}>
              {siteConfig.phone}
            </a>
          </p>
        </div>
      </div>
      <div className="container-page flex items-center justify-between gap-3 py-3">
        <NavLink to={paths.home} className="flex min-w-0 items-center gap-2 no-underline sm:gap-3">
          <img src="/favicon.svg" alt="" width={40} height={40} className="shrink-0" />
          <span className="min-w-0">
            <span className="block text-lg font-bold text-primary">{siteConfig.shortName}</span>
            <span className="hidden truncate text-xs text-muted sm:block">{t('site.name')}</span>
          </span>
        </NavLink>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onMouseEnter={() => prefetch(item.preload)}
              onFocus={() => prefetch(item.preload)}
            >
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <label className="sr-only" htmlFor="locale-switch">
            {t('nav.language')}
          </label>
          <select
            id="locale-switch"
            className="min-h-11 max-w-[5.5rem] rounded-lg border border-line bg-white px-2 sm:max-w-none"
            value={locale}
            aria-label={t('nav.language')}
            onChange={(event) => setLocale(event.target.value === 'en' ? 'en' : 'bn')}
          >
            <option value="bn">{t('nav.bangla')}</option>
            <option value="en">{t('nav.english')}</option>
          </select>
          <span className="sr-only" aria-live="polite">
            {t('nav.language')}: {t(isBn ? 'nav.bangla' : 'nav.english')}
          </span>
          <div className="hidden items-center gap-2 sm:flex">
            {user ? (
              <>
                <ButtonLink to={paths.dashboard} variant="secondary">
                  {t('nav.dashboard')}
                </ButtonLink>
                <Button variant="ghost" onClick={() => void logout()}>
                  {t('nav.logout')}
                </Button>
              </>
            ) : (
              <ButtonLink to={paths.login} variant="secondary">
                {t('nav.login')}
              </ButtonLink>
            )}
          </div>
          <Button className="lg:hidden" variant="ghost" onClick={() => setOpen(true)}>
            {t('nav.menu')}
          </Button>
        </div>
      </div>
      <Dialog open={open} title={t('nav.mainMenu')} onClose={closeMenu} closeLabel={t('nav.close')}>
        <nav className="grid gap-2" aria-label="Mobile">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} onClick={closeMenu}>
              {t(`nav.${item.key}`)}
            </NavLink>
          ))}
          <NavLink to={paths.applicationLookup} className={linkClass} onClick={closeMenu}>
            {t('nav.downloadCopy')}
          </NavLink>
          <NavLink to={paths.paymentLookup} className={linkClass} onClick={closeMenu}>
            {t('nav.pay')}
          </NavLink>
          <NavLink to={paths.complain} className={linkClass} onClick={closeMenu}>
            {t('nav.complain')}
          </NavLink>
          {user ? (
            <>
              <NavLink to={paths.dashboard} className={linkClass} onClick={closeMenu}>
                {t('nav.dashboard')}
              </NavLink>
              <Button
                variant="ghost"
                onClick={() => {
                  closeMenu()
                  void logout()
                }}
              >
                {t('nav.logout')}
              </Button>
            </>
          ) : (
            <NavLink to={paths.login} className={linkClass} onClick={closeMenu}>
              {t('nav.login')}
            </NavLink>
          )}
        </nav>
      </Dialog>
    </header>
  )
}
