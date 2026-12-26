import { useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { HiOutlineBars3, HiOutlineXMark } from 'react-icons/hi2'
import { motion } from 'motion/react'
import { useLocale } from '@/i18n/hooks/useLocale'
import { siteConfig } from '@/shared/config/site'
import { cn } from '@/shared/lib/cn'
import { Button } from '@/shared/ui/Button'
import { Icon, type IconName } from '@/shared/ui/Icon'
import { useAuth } from '@/app/providers/AuthProvider'
import { paths } from '@/shared/config/routes'
import { pageImports, prefetch } from '@/app/router/prefetch'
import { useSmoothMotion } from '@/shared/hooks/useSmoothMotion'

const ADMISSION_EVENT_ID = 'admission-2027'

type NavKey =
  | 'home'
  | 'aboutBksp'
  | 'sportsTraining'
  | 'admission'
  | 'updates'
  | 'events'
  | 'results'
  | 'notices'
  | 'gallery'
  | 'contact'
  | 'apply'
  | 'login'
  | 'downloadApplicantCopy'
  | 'makePayment'
  | 'addNewGame'
  | 'media'
  | 'complain'
  | 'organization'
  | 'recommendTalent'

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
  {
    to: paths.home,
    key: 'home',
    preload: pageImports.home,
  },
  {
    to: paths.about,
    key: 'aboutBksp',
    preload: pageImports.about,
  },
  {
    to: paths.sports,
    key: 'sportsTraining',
    preload: pageImports.sports,
  },
  {
    to: paths.event(ADMISSION_EVENT_ID),
    key: 'admission',
    preload: pageImports.eventDetails,
    children: [
      {
        to: paths.login,
        key: 'login',
        icon: 'login',
        preload: pageImports.login,
      },
      {
        to: paths.applicationLookup,
        key: 'downloadApplicantCopy',
        icon: 'download',
        preload: pageImports.applicationLookup,
      },
      {
        to: paths.paymentLookup,
        key: 'makePayment',
        icon: 'pay',
        preload: pageImports.paymentLookup,
      },
      {
        to: paths.addGame,
        key: 'addNewGame',
        icon: 'sport',
        preload: pageImports.addGame,
      },
    ],
  },
  {
    to: paths.events,
    key: 'updates',
    preload: pageImports.events,
    children: [
      {
        to: paths.events,
        key: 'events',
        icon: 'calendar',
        preload: pageImports.events,
      },
      {
        to: paths.results,
        key: 'results',
        icon: 'trophy',
        preload: pageImports.results,
      },
      {
        to: paths.notices,
        key: 'notices',
        icon: 'bell',
        preload: pageImports.notices,
      },
      {
        to: paths.mediaResults,
        key: 'media',
        icon: 'copy',
        preload: pageImports.media,
      },
    ],
  },
  {
    to: paths.gallery,
    key: 'gallery',
    preload: pageImports.gallery,
  },
  {
    to: paths.contact,
    key: 'contact',
    preload: pageImports.contact,
    children: [
      {
        to: paths.complain,
        key: 'complain',
        icon: 'help',
        preload: pageImports.complain,
      },
      {
        to: paths.organization,
        key: 'organization',
        icon: 'school',
        preload: pageImports.organization,
      },
      {
        to: paths.recommendTalent,
        key: 'recommendTalent',
        icon: 'star',
        preload: pageImports.recommendTalent,
      },
    ],
  },
];



function pathActive(pathname: string, to: string) {
  if (to === paths.home) return pathname === paths.home
  return pathname === to || pathname.startsWith(`${to}/`)
}

function isAdmissionPath(pathname: string) {
  return (
    pathActive(pathname, paths.event(ADMISSION_EVENT_ID)) ||
    pathActive(pathname, paths.apply(ADMISSION_EVENT_ID)) ||
    pathActive(pathname, paths.applicationLookup) ||
    pathname.startsWith('/application/') ||
    pathActive(pathname, paths.paymentLookup) ||
    pathActive(pathname, paths.addGame)
  )
}

function itemActive(pathname: string, item: NavItem) {
  if (item.key === 'updates' || item.key === 'events') {
    return (
      pathname === paths.events ||
      (pathname.startsWith(`${paths.events}/`) && !isAdmissionPath(pathname)) ||
      pathActive(pathname, paths.results) ||
      pathActive(pathname, paths.notices) ||
      pathActive(pathname, paths.mediaResults)
    )
  }
  if (item.key === 'admission') {
    return isAdmissionPath(pathname) || pathActive(pathname, paths.login)
  }
  if (item.to && pathActive(pathname, item.to)) return true
  return item.children?.some((child) => pathActive(pathname, child.to)) ?? false
}

function BangladeshFlag() {
  return (
    <svg viewBox="0 0 20 14" className="h-3.5 w-5 rounded-[2px]" aria-hidden="true">
      <rect width="20" height="14" fill="#006a4e" />
      <circle cx="9" cy="7" r="4" fill="#f42a41" />
    </svg>
  )
}

function navLinkClass(active: boolean) {
  return cn(
    'relative whitespace-nowrap rounded-full px-2 py-2 text-sm font-semibold no-underline',
    active ? 'bg-primary-soft text-primary' : 'text-navy hover:bg-navy-soft',
  )
}

function NavDropdown({ item }: { item: NavItem }) {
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
      <div className={cn('flex items-center rounded-full', active && 'bg-primary-soft')}>
        {item.to ? (
          <Link
            to={item.to}
            aria-current={active ? 'page' : undefined}
            className={cn(navLinkClass(active), 'bg-transparent hover:bg-transparent')}
            onMouseEnter={() => item.preload && prefetch(item.preload)}
            onFocus={() => item.preload && prefetch(item.preload)}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ) : (
          <button
            type="button"
            className={cn(navLinkClass(active), 'inline-flex items-center gap-1 bg-transparent')}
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
            className={cn('rounded-full py-2 pr-2', active ? 'text-primary' : 'text-navy')}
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
        <div id={menuId} className="absolute left-0 top-full z-50 min-w-64 rounded-xl border border-line bg-white p-2 shadow-lg">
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
  const location = useLocation()
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [compact, setCompact] = useState(() => window.scrollY > 24)
  const smooth = useSmoothMotion()

  useEffect(() => {
    if (!shown) return
    const node = dialogRef.current
    if (node && !node.open) node.showModal()
    const frame = window.requestAnimationFrame(() => setOpen(true))
    return () => window.cancelAnimationFrame(frame)
  }, [shown])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setCompact((wasCompact) => (y <= 8 ? false : y > 24 ? true : wasCompact))
    }
    onScroll()
    const frame = window.requestAnimationFrame(onScroll)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [location.pathname])

  function closeMenu() {
    if (!shown) return
    closing.current = true
    if (!smooth) {
      setOpen(false)
      setShown(false)
      dialogRef.current?.close()
      return
    }
    setOpen(false)
  }

  useEffect(() => {
    closeMenu()
  }, [location.pathname])

  return (
    <header className="no-print sticky top-0 z-40 [overflow-anchor:none]">
      <div className="bg-navy text-white">
        <div className="mx-auto flex w-[min(1120px,calc(100%-1.5rem))] flex-wrap items-center justify-between gap-2 py-2 text-sm">
          <div className="flex flex-wrap items-center gap-3">
            <p className="inline-flex items-center gap-2 font-semibold">
              <BangladeshFlag />
              {t('nav.country')}
            </p>
            <label className="sr-only" htmlFor="locale-switch">
              {t('nav.language')}
            </label>
            <select
              id="locale-switch"
              className="min-h-4 rounded-md border border-white/25 bg-primary-dark px-2 text-white"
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
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a className="inline-flex items-center gap-1.5 text-white no-underline hover:underline" href={`tel:${siteConfig.phone.replaceAll(' ', '')}`}>
              <Icon name="phone" className="h-4 w-4" />
              {siteConfig.phone}
            </a>
            <a className="hidden items-center gap-1.5 text-white no-underline hover:underline sm:inline-flex" href={`mailto:${siteConfig.email}`}>
              <Icon name="contact" className="h-4 w-4" />
              {siteConfig.email}
            </a>
            <a
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white no-underline hover:bg-white/10"
              href={siteConfig.officialSite}
              aria-label={t('home.officialWebsite')}
            >
              <Icon name="globe" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative -mt-0 rounded-t-[1.75rem] bg-white shadow-sm">
        <div className="mx-auto flex w-[min(1120px,calc(100%-1.5rem))] items-center justify-between gap-3 py-1">
          <NavLink to={paths.home} className="flex shrink-0 items-center gap-3 no-underline">
            <img
              src="/images/logo-01.png"
              alt=""
              width={100}
              height={100}
              className={cn(
                'w-auto shrink-0 transition-[height] duration-200',
                compact ? 'h-10 sm:h-11 lg:h-14' : 'h-14 sm:h-16 lg:h-[100px]',
              )}
            />
         
          </NavLink>
          <nav className="hidden min-w-0 items-center gap-0.5 lg:flex" aria-label={t('nav.primary')}>
            {navItems.map((item) =>
              item.children ? (
                <NavDropdown key={item.key} item={item} />
              ) : (
                <Link
                  key={item.key}
                  to={item.to ?? paths.home}
                  aria-current={itemActive(location.pathname, item) ? 'page' : undefined}
                  className={navLinkClass(itemActive(location.pathname, item))}
                  onMouseEnter={() => item.preload && prefetch(item.preload)}
                  onFocus={() => item.preload && prefetch(item.preload)}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              ),
            )}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to={paths.events}
              className="hidden h-10 w-10 items-center justify-center rounded-full text-navy no-underline hover:bg-navy-soft lg:inline-flex"
              aria-label={t('actions.search')}
              onMouseEnter={() => prefetch(pageImports.events)}
            >
              <Icon name="search" className="h-5 w-5" />
            </Link>
            {user ? (
              <NavLink to={paths.dashboard} className="hidden text-sm font-semibold text-navy no-underline hover:text-primary xl:inline">
                {t('nav.dashboard')}
              </NavLink>
            ) : (
              <NavLink to={paths.login} className="hidden text-sm font-semibold text-navy no-underline hover:text-primary xl:inline">
                {t('nav.login')}
              </NavLink>
            )}
            <NavLink
              to={paths.apply(ADMISSION_EVENT_ID)}
              className="hidden min-h-8 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white no-underline hover:bg-primary-dark sm:inline-flex"
            >
              <Icon name="login" className="h-4 w-4" />
              {t('nav.applyNow')}
            </NavLink>
            <button
              ref={triggerRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-navy hover:bg-navy-soft lg:hidden"
              aria-label={t('nav.menu')}
              aria-haspopup="dialog"
              aria-expanded={shown}
              aria-controls="mobile-nav-dialog"
              onClick={() => setShown(true)}
            >
              <HiOutlineBars3 className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      
      <motion.dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        className="nav-drawer no-print lg:hidden"
        aria-labelledby={titleId}
        initial={false}
        animate={{ x: smooth && !open ? '-100%' : 0 }}
        transition={smooth ? { duration: 0.36, ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
        onAnimationComplete={() => {
          if (closing.current && !open) dialogRef.current?.close()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu()
        }}
        onCancel={(event) => {
          event.preventDefault()
          closeMenu()
        }}
        onClose={() => {
          closing.current = false
          setOpen(false)
          setShown(false)
          triggerRef.current?.focus()
        }}
      >
        <div className="flex h-dvh w-full flex-col overflow-hidden border-r border-line bg-white shadow-2xl">
          <header className="flex shrink-0 items-center justify-between gap-3 bg-primary-dark px-3 py-3 text-white sm:px-5 sm:py-4">
            <h2 id={titleId} className="text-sm font-bold tracking-tight sm:text-lg">
              {t('nav.mainMenu')}
            </h2>
            <button
              type="button"
              onClick={closeMenu}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
              aria-label={t('nav.close')}
            >
              <HiOutlineXMark className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>
          <nav className="grid min-h-0 flex-1 content-start gap-2 overflow-y-auto overscroll-contain p-4" aria-label={t('nav.mobile')}>
          {navItems.map((item) =>
            item.children ? (
              <div key={item.key} className="grid gap-1">
                {item.to ? (
                  <Link
                    to={item.to}
                    aria-current={itemActive(location.pathname, item) ? 'page' : undefined}
                    className={navLinkClass(itemActive(location.pathname, item))}
                    onClick={closeMenu}
                  >
                    {t(`nav.${item.key}`)}
                  </Link>
                ) : (
                  <p className="px-3 pt-2 text-sm font-bold text-navy">{t(`nav.${item.key}`)}</p>
                )}
                {item.children.map((child) => (
                  <NavLink
                    key={child.to}
                    to={child.to}
                    className={({ isActive }) => cn(navLinkClass(isActive), 'ml-3 inline-flex items-center gap-2')}
                    onClick={closeMenu}
                  >
                    <Icon name={child.icon} className="h-4 w-4 shrink-0" />
                    {t(`nav.${child.key}`)}
                  </NavLink>
                ))}
              </div>
            ) : (
              <Link
                key={item.key}
                to={item.to ?? paths.home}
                aria-current={itemActive(location.pathname, item) ? 'page' : undefined}
                className={navLinkClass(itemActive(location.pathname, item))}
                onClick={closeMenu}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ),
          )}
          <NavLink to={paths.apply(ADMISSION_EVENT_ID)} className={() => navLinkClass(false)} onClick={closeMenu}>
            {t('nav.applyNow')}
          </NavLink>
          {user ? (
            <>
              <NavLink to={paths.dashboard} className={({ isActive }) => navLinkClass(isActive)} onClick={closeMenu}>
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
            <NavLink to={paths.login} className={({ isActive }) => navLinkClass(isActive)} onClick={closeMenu}>
              {t('nav.login')}
            </NavLink>
          )}
          </nav>
        </div>
      </motion.dialog>
    </header>
  )
}
