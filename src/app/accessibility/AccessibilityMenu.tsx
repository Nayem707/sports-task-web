import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import type { IconType } from 'react-icons'
import {
  HiOutlineAcademicCap,
  HiOutlineArrowPath,
  HiOutlineArrowsPointingOut,
  HiOutlineBars3BottomLeft,
  HiOutlineBoltSlash,
  HiOutlineBookOpen,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineCursorArrowRays,
  HiOutlineDocumentText,
  HiOutlineEye,
  HiOutlineEyeSlash,
  HiOutlineFlag,
  HiOutlineHandRaised,
  HiOutlineHashtag,
  HiOutlineLanguage,
  HiOutlineLink,
  HiOutlineMagnifyingGlassPlus,
  HiOutlineMoon,
  HiOutlinePaintBrush,
  HiOutlinePhoto,
  HiOutlineSwatch,
  HiOutlineUserGroup,
  HiOutlineViewColumns,
  HiOutlineWrenchScrewdriver,
  HiOutlineXMark,
} from 'react-icons/hi2'
import { useAccessibilitySettings } from '@/app/accessibility/useAccessibilitySettings'
import {
  COLOR_KEYS,
  COLOR_PICKER_KEYS,
  COLOR_SWATCHES,
  CONTENT_KEYS,
  FONT_SIZE_STEPS,
  PROFILE_IDS,
  TOOL_KEYS,
  type ColorKey,
  type ColorPickerKey,
  type ContentKey,
  type ProfileId,
  type ToolKey,
} from '@/app/accessibility/types'
import { useLocale } from '@/i18n/hooks/useLocale'
import { paths } from '@/shared/config/routes'
import { useSmoothMotion } from '@/shared/hooks/useSmoothMotion'
import { cn } from '@/shared/lib/cn'

function AccessibilityIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" data-a11y-keep>
      <circle cx="12" cy="4.5" r="2.25" />
      <path d="M4.75 9.25a1.1 1.1 0 0 1 1.1-1.1h12.3a1.1 1.1 0 1 1 0 2.2h-4.05v3.35l3.55 7.05a1.1 1.1 0 1 1-1.98.99L12.75 15.1h-1.5l-2.92 6.64a1.1 1.1 0 1 1-1.98-.99l3.55-7.05V10.35H5.85a1.1 1.1 0 0 1-1.1-1.1Z" />
    </svg>
  )
}

function Section({ icon: Icon, title, children }: { icon: IconType; title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-2 text-navy">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-primary-dark">
          <Icon className="h-4 w-4" aria-hidden="true" data-a11y-keep />
        </span>
        <h3 className="text-sm font-bold tracking-tight">{title}</h3>
      </div>
      {children}
    </section>
  )
}

function ToggleCard({
  label,
  pressed,
  onClick,
  icon: Icon,
}: {
  label: string
  pressed: boolean
  onClick: () => void
  icon: IconType
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className="group flex min-w-0 flex-col items-center gap-1.5 text-center sm:gap-2">
      <span
        className={cn(
          'inline-flex h-11 w-11 items-center justify-center rounded-full border-2 transition sm:h-14 sm:w-14',
          pressed
            ? 'border-primary bg-primary-dark text-white shadow-md'
            : 'border-primary/20 bg-white text-primary group-hover:border-primary/50 group-hover:bg-primary-soft',
        )}
      >
        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" data-a11y-keep />
      </span>
      <span className={cn('line-clamp-2 max-w-full text-[10px] font-semibold leading-snug sm:text-[11px]', pressed ? 'text-primary-dark' : 'text-navy')}>
        {label}
      </span>
    </button>
  )
}

const PROFILE_ICONS: Record<ProfileId, IconType> = {
  motor: HiOutlineHandRaised,
  blind: HiOutlineEyeSlash,
  colorblind: HiOutlineSwatch,
  dyslexia: HiOutlineBookOpen,
  lowVision: HiOutlineMagnifyingGlassPlus,
  cognitive: HiOutlineAcademicCap,
  seizure: HiOutlineBoltSlash,
  adhd: HiOutlineEye,
}

const CONTENT_ICONS: Record<ContentKey, IconType> = {
  highlightHeadings: HiOutlineHashtag,
  highlightLinks: HiOutlineLink,
  dyslexiaFont: HiOutlineLanguage,
  letterSpacing: HiOutlineArrowsPointingOut,
  lineHeight: HiOutlineBars3BottomLeft,
  fontWeight: HiOutlineDocumentText,
}

const COLOR_ICONS: Record<ColorKey, IconType> = {
  contrast: HiOutlineEye,
  saturation: HiOutlineSwatch,
  monochrome: HiOutlinePaintBrush,
}

const TOOL_ICONS: Record<ToolKey, IconType> = {
  textSimplifier: HiOutlineMagnifyingGlassPlus,
  pageStructure: HiOutlineViewColumns,
  keyboardNav: HiOutlineCursorArrowRays,
  darkMode: HiOutlineMoon,
  hideImages: HiOutlinePhoto,
  readingGuide: HiOutlineBookOpen,
  stopAnimations: HiOutlineArrowPath,
  largeCursor: HiOutlineCursorArrowRays,
  largeWidget: HiOutlineHandRaised,
}

export function AccessibilityMenu() {
  const { t } = useLocale()
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const guideRaf = useRef(0)
  const closing = useRef(false)
  const [open, setOpen] = useState(false)
  const [shown, setShown] = useState(false)
  const [guideY, setGuideY] = useState(0)
  const { settings, fontPercent, updateSetting, toggleSetting, setColor, setProfile, resetSettings } =
    useAccessibilitySettings()
  const smooth = useSmoothMotion()

  useEffect(() => {
    if (!shown) return
    const node = dialogRef.current
    if (node && !node.open) node.showModal()
    const frame = window.requestAnimationFrame(() => setOpen(true))
    return () => window.cancelAnimationFrame(frame)
  }, [shown])

  const closeMenu = () => {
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
    if (!settings.readingGuide) return
    const onMove = (event: PointerEvent) => {
      if (guideRaf.current) return
      guideRaf.current = window.requestAnimationFrame(() => {
        guideRaf.current = 0
        setGuideY(event.clientY)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (guideRaf.current) window.cancelAnimationFrame(guideRaf.current)
    }
  }, [settings.readingGuide])

  const triggerSize = settings.largeWidget ? 'h-14 w-14 sm:h-16 sm:w-16' : 'h-11 w-11 sm:h-12 sm:w-12'

  return (
    <>
      {settings.readingGuide ? <div className="a11y-reading-guide" style={{ top: guideY }} aria-hidden="true" /> : null}

      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={shown}
        aria-controls="accessibility-menu-dialog"
        onClick={() => setShown(true)}
        className={cn(
          'no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-[70] inline-flex items-center justify-center rounded-full bg-primary text-white shadow-lg hover:bg-primary-dark sm:bottom-5 sm:right-5',
          triggerSize,
          shown && 'pointer-events-none opacity-0',
        )}
        title={t('a11y.menu')}
      >
        <AccessibilityIcon className={settings.largeWidget ? 'h-7 w-7 sm:h-8 sm:w-8' : 'h-5 w-5 sm:h-6 sm:w-6'} />
        <span className="sr-only">{t('a11y.open')}</span>
      </button>

      <motion.dialog
        ref={dialogRef}
        id="accessibility-menu-dialog"
        className="a11y-drawer no-print"
        aria-labelledby={titleId}
        initial={false}
        animate={{ x: smooth && !open ? '100%' : 0 }}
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
        <div className="flex h-dvh w-full flex-col overflow-hidden border-l border-line bg-white shadow-2xl">
          <header className="shrink-0 bg-primary-dark px-3 py-3 text-white sm:px-5 sm:py-4">
            <div className="flex items-center justify-between gap-3">
              <h2 id={titleId} className="text-sm font-bold tracking-tight sm:text-lg">
                {t('a11y.menu')}
              </h2>
              <button
                type="button"
                onClick={closeMenu}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                aria-label={t('nav.close')}
              >
                <HiOutlineXMark className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <Link
              to={paths.complain}
              onClick={closeMenu}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white px-3 py-2.5 text-xs font-semibold text-primary-dark no-underline hover:bg-primary-soft sm:mt-4 sm:text-sm"
            >
              <HiOutlineFlag className="h-4 w-4" aria-hidden="true" />
              {t('a11y.report')}
            </Link>
          </header>

          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain px-3 py-4 sm:space-y-7 sm:px-5 sm:py-5">
            <Section icon={HiOutlineUserGroup} title={t('a11y.profiles')}>
              <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                {PROFILE_IDS.map((id) => {
                  const Icon = PROFILE_ICONS[id]
                  const active = settings.profile === id
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setProfile(id)}
                      className="group flex min-w-0 flex-col items-center gap-1.5 text-center sm:gap-2"
                    >
                      <span
                        className={cn(
                          'inline-flex h-11 w-11 items-center justify-center rounded-full border-2 transition sm:h-14 sm:w-14',
                          active
                            ? 'border-primary bg-primary-dark text-white shadow-md'
                            : 'border-primary/20 bg-white text-primary group-hover:border-primary/50 group-hover:bg-primary-soft',
                        )}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" data-a11y-keep />
                      </span>
                      <span className="w-full min-w-0">
                        <span className={cn('line-clamp-2 text-[10px] font-bold leading-snug sm:text-[11px]', active ? 'text-primary-dark' : 'text-navy')}>
                          {t(`a11y.profile.${id}`)}
                        </span>
                        <span className="mt-0.5 hidden text-[10px] leading-relaxed text-muted sm:line-clamp-2 sm:block">
                          {t(`a11y.profileHint.${id}`)}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </Section>

            <Section icon={HiOutlineBookOpen} title={t('a11y.content')}>
              <div className="rounded-2xl border border-line bg-white p-3 sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold text-primary-dark sm:text-sm">{t('a11y.fontSize')}</p>
                  <span className="text-xs font-semibold text-primary-dark sm:text-sm">{fontPercent}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={t('a11y.fontDown')}
                    disabled={settings.fontSizeLevel <= 1}
                    onClick={() => updateSetting('fontSizeLevel', Math.max(1, settings.fontSizeLevel - 1))}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary-dark hover:bg-primary-soft disabled:opacity-40"
                  >
                    <HiOutlineChevronLeft className="h-5 w-5" aria-hidden="true" data-a11y-keep />
                  </button>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    step={1}
                    value={settings.fontSizeLevel}
                    aria-label={t('a11y.fontSize')}
                    onChange={(event) => updateSetting('fontSizeLevel', Number(event.target.value))}
                    className="a11y-font-slider h-2 flex-1 cursor-pointer appearance-none rounded-full bg-line"
                  />
                  <button
                    type="button"
                    aria-label={t('a11y.fontUp')}
                    disabled={settings.fontSizeLevel >= 5}
                    onClick={() => updateSetting('fontSizeLevel', Math.min(5, settings.fontSizeLevel + 1))}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-primary-dark hover:bg-primary-soft disabled:opacity-40"
                  >
                    <HiOutlineChevronRight className="h-5 w-5" aria-hidden="true" data-a11y-keep />
                  </button>
                </div>
                <div role="group" aria-label={t('a11y.fontLevels')} className="mt-4 flex items-center justify-between px-1">
                  {FONT_SIZE_STEPS.map((step) => (
                    <button
                      key={step.level}
                      type="button"
                      aria-pressed={settings.fontSizeLevel === step.level}
                      onClick={() => updateSetting('fontSizeLevel', step.level)}
                      className={cn(
                        'inline-flex min-w-8 items-center justify-center rounded-md px-2.5 py-1 text-sm font-bold',
                        settings.fontSizeLevel === step.level ? 'bg-primary-dark text-white' : 'text-primary-dark hover:bg-primary-soft',
                      )}
                    >
                      {step.level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                {CONTENT_KEYS.map((key) => (
                  <ToggleCard
                    key={key}
                    label={t(`a11y.toggle.${key}`)}
                    pressed={settings[key]}
                    onClick={() => toggleSetting(key)}
                    icon={CONTENT_ICONS[key]}
                  />
                ))}
              </div>
            </Section>

            <Section icon={HiOutlineSwatch} title={t('a11y.colors')}>
              <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                {COLOR_KEYS.map((key) => (
                  <ToggleCard
                    key={key}
                    label={t(`a11y.toggle.${key}`)}
                    pressed={settings[key]}
                    onClick={() => toggleSetting(key)}
                    icon={COLOR_ICONS[key]}
                  />
                ))}
              </div>
              <div className="mt-3 grid gap-2">
                {COLOR_PICKER_KEYS.map((key: ColorPickerKey) => {
                  const selected = settings[key]
                  return (
                    <div
                      key={key}
                      role="group"
                      aria-label={t(`a11y.picker.${key}`)}
                      className="flex flex-col gap-2 rounded-2xl border border-line bg-white px-3 py-2.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between"
                    >
                      <span className="shrink-0 text-xs font-semibold text-primary-dark">{t(`a11y.picker.${key}`)}</span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {COLOR_SWATCHES.map((color) => {
                          const active = selected === color
                          return (
                            <button
                              key={color}
                              type="button"
                              aria-label={`${t(`a11y.picker.${key}`)}: ${color}`}
                              aria-pressed={active}
                              onClick={() => setColor(key, active ? '' : color)}
                              className={cn(
                                'h-5 w-5 rounded-full border border-navy/40 sm:h-6 sm:w-6',
                                active && 'ring-2 ring-primary ring-offset-1',
                              )}
                              style={{ backgroundColor: color }}
                            />
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </Section>

            <Section icon={HiOutlineWrenchScrewdriver} title={t('a11y.tools')}>
              <div className="grid grid-cols-3 gap-x-1.5 gap-y-3 sm:gap-x-2 sm:gap-y-4">
                {TOOL_KEYS.map((key) => (
                  <ToggleCard
                    key={key}
                    label={t(`a11y.toggle.${key}`)}
                    pressed={settings[key]}
                    onClick={() => toggleSetting(key)}
                    icon={TOOL_ICONS[key]}
                  />
                ))}
              </div>
            </Section>
          </div>

          <footer className="flex shrink-0 flex-col gap-2 bg-primary-dark px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-[10px] text-white/80 sm:text-[11px]">{t('a11y.saved')}</p>
            <button
              type="button"
              onClick={resetSettings}
              className="rounded-lg bg-white px-3 py-2 text-xs font-bold text-primary-dark hover:bg-primary-soft"
            >
              {t('a11y.reset')}
            </button>
          </footer>
        </div>
      </motion.dialog>
    </>
  )
}
