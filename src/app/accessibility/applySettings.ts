import {
  A11Y_EVENT,
  COLOR_KEYS,
  CONTENT_KEYS,
  DEFAULT_SETTINGS,
  FONT_SIZE_STEPS,
  PROFILE_IDS,
  STORAGE_KEY,
  TOOL_KEYS,
  type AccessibilitySettings,
  type ColorPickerKey,
  type ProfileId,
  type ToggleKey,
} from '@/app/accessibility/types'

const TOGGLE_ATTR: Record<ToggleKey, string> = {
  highlightHeadings: 'data-a11y-highlight-headings',
  highlightLinks: 'data-a11y-highlight-links',
  dyslexiaFont: 'data-a11y-dyslexia',
  letterSpacing: 'data-a11y-letter-spacing',
  lineHeight: 'data-a11y-line-height',
  fontWeight: 'data-a11y-font-weight',
  contrast: 'data-a11y-contrast',
  saturation: 'data-a11y-saturation',
  monochrome: 'data-a11y-monochrome',
  textSimplifier: 'data-a11y-simplify',
  pageStructure: 'data-a11y-structure',
  keyboardNav: 'data-a11y-keyboard',
  darkMode: 'data-a11y-dark',
  hideImages: 'data-a11y-hide-images',
  readingGuide: 'data-a11y-reading-guide',
  stopAnimations: 'data-a11y-stop-animations',
  largeCursor: 'data-a11y-large-cursor',
  largeWidget: 'data-a11y-large-widget',
}

const COLOR_ATTR: Record<ColorPickerKey, { attr: string; variable: string }> = {
  textColor: { attr: 'data-a11y-text-color', variable: '--a11y-text' },
  titleColor: { attr: 'data-a11y-title-color', variable: '--a11y-title' },
  backgroundColor: { attr: 'data-a11y-bg-color', variable: '--a11y-bg' },
}

export const PROFILE_PRESETS: Record<ProfileId, Partial<AccessibilitySettings>> = {
  motor: { largeCursor: true, keyboardNav: true, largeWidget: true, highlightLinks: true },
  blind: { keyboardNav: true, highlightLinks: true, highlightHeadings: true, contrast: true },
  colorblind: { contrast: true, highlightLinks: true },
  dyslexia: { dyslexiaFont: true, letterSpacing: true, lineHeight: true },
  lowVision: { fontSizeLevel: 4, contrast: true, largeCursor: true, largeWidget: true },
  cognitive: { readingGuide: true, highlightHeadings: true, lineHeight: true, textSimplifier: true },
  seizure: { stopAnimations: true, saturation: true },
  adhd: { readingGuide: true, stopAnimations: true, highlightHeadings: true },
}

function isProfileId(value: unknown): value is ProfileId {
  return typeof value === 'string' && PROFILE_IDS.includes(value as ProfileId)
}

function clampFont(level: unknown) {
  const numeric = typeof level === 'number' ? level : Number(level)
  if (!Number.isFinite(numeric)) return DEFAULT_SETTINGS.fontSizeLevel
  return Math.min(5, Math.max(1, Math.round(numeric)))
}

function readColor(value: unknown) {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value) ? value.toLowerCase() : ''
}

export function normalizeSettings(value: unknown): AccessibilitySettings {
  const source = value && typeof value === 'object' ? (value as Partial<AccessibilitySettings>) : {}
  const next: AccessibilitySettings = { ...DEFAULT_SETTINGS }
  next.profile = isProfileId(source.profile) ? source.profile : null
  next.fontSizeLevel = clampFont(source.fontSizeLevel)
  next.textColor = readColor(source.textColor)
  next.titleColor = readColor(source.titleColor)
  next.backgroundColor = readColor(source.backgroundColor)
  for (const key of [...CONTENT_KEYS, ...COLOR_KEYS, ...TOOL_KEYS]) {
    next[key] = source[key] === true
  }
  return next
}

export function loadSettings(): AccessibilitySettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? normalizeSettings(JSON.parse(raw)) : { ...DEFAULT_SETTINGS }
  } catch {
    return { ...DEFAULT_SETTINGS }
  }
}

export function saveSettings(settings: AccessibilitySettings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
}

export function fontPercent(level: number) {
  return FONT_SIZE_STEPS.find((step) => step.level === level)?.percent ?? 100
}

export function applyAccessibilitySettings(settings: AccessibilitySettings) {
  const root = document.documentElement
  root.dataset.a11yFont = String(settings.fontSizeLevel)
  if (settings.profile) root.dataset.a11yProfile = settings.profile
  else delete root.dataset.a11yProfile

  for (const key of [...CONTENT_KEYS, ...COLOR_KEYS, ...TOOL_KEYS]) {
    if (settings[key]) root.setAttribute(TOGGLE_ATTR[key], '')
    else root.removeAttribute(TOGGLE_ATTR[key])
  }

  for (const key of Object.keys(COLOR_ATTR) as ColorPickerKey[]) {
    const color = settings[key]
    const { attr, variable } = COLOR_ATTR[key]
    if (color) {
      root.style.setProperty(variable, color)
      root.setAttribute(attr, '')
    } else {
      root.style.removeProperty(variable)
      root.removeAttribute(attr)
    }
  }

  window.dispatchEvent(new Event(A11Y_EVENT))
}

export function clearAccessibilitySettings() {
  applyAccessibilitySettings(DEFAULT_SETTINGS)
  localStorage.removeItem(STORAGE_KEY)
}
