import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { Button, ButtonLink } from '@/shared/ui/Button'
import { Dialog } from '@/shared/ui/Dialog'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { useAuth } from '@/app/providers/AuthProvider'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'

type NavKey =
  | 'home'
  | 'events'
  | 'notices'
  | 'media'
  | 'sports'
  | 'gallery'
  | 'results'
  | 'application'
  | 'addNewGame'
  | 'downloadApplicantCopy'
  | 'makePayment'
  | 'registration'
  | 'organization'
  | 'recommendTalent'
  | 'about'
  | 'contact'

type NavChild = {
  to: string
  key: NavKey
  icon: IconName
  preload: () => Promise<unknown>
}

type NavItem = {
  key: NavKey
  to?: string
  preload?: () => Promise<unknown>
  children?: NavChild[]
}

const navItems: NavItem[] = [
  { to: paths.home, key: 'home', preload: pageImports.home },
  {
    key: 'events',
    to: paths.events,
    preload: pageImports.events,
    children: [
      { to: paths.notices, key: 'notices', icon: 'notices', preload: pageImports.notices },
      { to: paths.mediaResults, key: 'media', icon: 'copy', preload: pageImports.media },
      { to: paths.gallery, key: 'gallery', icon: 'photo', preload: pageImports.gallery },
    ],
  },
  { to: paths.sports, key: 'sports', preload: pageImports.sports },
  {
    key: 'application',
    children: [
      { to: paths.addGame, key: 'addNewGame', icon: 'apply', preload: pageImports.addGame },
      { to: paths.applicationLookup, key: 'downloadApplicantCopy', icon: 'download', preload: pageImports.applicationLookup },
      { to: paths.paymentLookup, key: 'makePayment', icon: 'pay', preload: pageImports.paymentLookup },
      { to: paths.results, key: 'results', icon: 'results', preload: pageImports.results },
    ],
  },
  {
    key: 'registration',
    children: [
      { to: paths.organization, key: 'organization', icon: 'school', preload: pageImports.organization },
      { to: paths.recommendTalent, key: 'recommendTalent', icon: 'star', preload: pageImports.recommendTalent },
    ],
  },
  { to: paths.about, key: 'about', preload: pageImports.about },
  { to: paths.contact, key: 'contact', preload: pageImports.contact },
]

function pathActive(pathname: string, to: string) {
  if (to === paths.home) return pathname === paths.home
  return pathname === to || pathname.startsWith(`${to}/`)
}

function itemActive(pathname: string, item: NavItem) {
  if (item.to && pathActive(pathname, item.to)) return true
  return item.children?.some((child) => pathActive(pathname, child.to)) ?? false
}

function NavDropdown({ item, linkClass }: { item: NavItem; linkClass: string }) {
  const { t } = useLocale()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()
  const active = itemActive(location.pathname, item)
  const label = t(`nav.${item.key}`)

  useEffect(() => {
    if (!open) return
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className={cn('flex items-center rounded-md', active ? 'bg-primary-soft text-primary' : 'text-navy')}>
        {item.to ? (
          <NavLink
            to={item.to}
            end={item.to === paths.home}
            className={cn(linkClass, 'bg-transparent hover:bg-transparent')}
            onMouseEnter={() => item.preload && prefetch(item.preload)}
            onFocus={() => item.preload && prefetch(item.preload)}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ) : (
          <button
            type="button"
            className={cn(linkClass, 'inline-flex items-center gap-1 bg-transparent')}
            aria-expanded={open}
            aria-controls={menuId}
            aria-haspopup="true"
            onClick={() => setOpen(true)}
          >
            {label}
            <Icon name="chevronDown" className="h-4 w-4" />
          </button>
        )}
        {item.to ? (
          <button
            type="button"
            className="rounded-md px-1 py-2"
            aria-expanded={open}
            aria-controls={menuId}
            aria-haspopup="true"
            aria-label={t('nav.submenu', { name: label })}
            onClick={() => setOpen(true)}
          >
            <Icon name="chevronDown" className="h-4 w-4" />
          </button>
        ) : null}
      </div>
      {open ? (
        <div
          id={menuId}
          className="absolute left-0 top-full z-50 min-w-64 rounded-xl border border-line bg-white p-2 shadow-lg"
        >
          {item.children?.map((child) => (
            <NavLink
              key={child.to}
              to={child.to}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold no-underline',
                  isActive ? 'bg-primary-soft text-primary' : 'text-navy hover:bg-navy-soft',
                )
              }
              onMouseEnter={() => prefetch(child.preload)}
              onFocus={() => prefetch(child.preload)}
              onClick={() => setOpen(false)}
            >
              <Icon name={child.icon} className="h-4 w-4 shrink-0" />
              {t(`nav.${child.key}`)}
            </NavLink>
          ))}
        </div>
      ) : null}
    </div>
  )
}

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

  const plainLinkClass =
    'rounded-md px-2 py-2 text-sm font-semibold no-underline text-navy hover:bg-navy-soft'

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
          {navItems.map((item) =>
            item.children ? (
              <NavDropdown key={item.key} item={item} linkClass={plainLinkClass} />
            ) : (
              <NavLink
                key={item.key}
                to={item.to ?? paths.home}
                end={item.to === paths.home}
                className={linkClass}
                onMouseEnter={() => item.preload && prefetch(item.preload)}
                onFocus={() => item.preload && prefetch(item.preload)}
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ),
          )}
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
          {navItems.map((item) =>
            item.children ? (
              <div key={item.key} className="grid gap-1">
                {item.to ? (
                  <NavLink to={item.to} end={item.to === paths.home} className={linkClass} onClick={closeMenu}>
                    {t(`nav.${item.key}`)}
                  </NavLink>
                ) : (
                  <p className="px-2 pt-2 text-sm font-bold text-navy">{t(`nav.${item.key}`)}</p>
                )}
                {item.children.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    className={({ isActive }) => cn(linkClass({ isActive }), 'ml-3 inline-flex items-center gap-2')}
                    onClick={closeMenu}
                  >
                    <Icon name={child.icon} className="h-4 w-4 shrink-0" />
                    {t(`nav.${child.key}`)}
                  </NavLink>
                ))}
              </div>
            ) : (
              <NavLink
                key={item.key}
                to={item.to ?? paths.home}
                end={item.to === paths.home}
                className={linkClass}
                onClick={closeMenu}
              >
                {t(`nav.${item.key}`)}
              </NavLink>
            ),
          )}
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
