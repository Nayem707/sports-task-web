export const PROFILE_IDS = [
  'motor',
  'blind',
  'colorblind',
  'dyslexia',
  'lowVision',
  'cognitive',
  'seizure',
  'adhd',
] as const

export type ProfileId = (typeof PROFILE_IDS)[number]

export const CONTENT_KEYS = [
  'highlightHeadings',
  'highlightLinks',
  'dyslexiaFont',
  'letterSpacing',
  'lineHeight',
  'fontWeight',
] as const

export const COLOR_KEYS = ['contrast', 'saturation', 'monochrome'] as const

export const TOOL_KEYS = [
  'textSimplifier',
  'pageStructure',
  'keyboardNav',
  'darkMode',
  'hideImages',
  'readingGuide',
  'stopAnimations',
  'largeCursor',
  'largeWidget',
] as const

export const COLOR_PICKER_KEYS = ['textColor', 'titleColor', 'backgroundColor'] as const

export type ContentKey = (typeof CONTENT_KEYS)[number]
export type ColorKey = (typeof COLOR_KEYS)[number]
export type ToolKey = (typeof TOOL_KEYS)[number]
export type ColorPickerKey = (typeof COLOR_PICKER_KEYS)[number]
export type ToggleKey = ContentKey | ColorKey | ToolKey

export type AccessibilitySettings = {
  profile: ProfileId | null
  fontSizeLevel: number
  textColor: string
  titleColor: string
  backgroundColor: string
} & Record<ToggleKey, boolean>

export const FONT_SIZE_STEPS = [
  { level: 1, percent: 100 },
  { level: 2, percent: 110 },
  { level: 3, percent: 125 },
  { level: 4, percent: 140 },
  { level: 5, percent: 160 },
] as const

export const COLOR_SWATCHES = ['#111111', '#ffffff', '#087443', '#0b5fff', '#e31e35', '#f5c518', '#6d28d9'] as const

export const STORAGE_KEY = 'bksp.a11y'
export const A11Y_EVENT = 'bksp-a11y'

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  profile: null,
  fontSizeLevel: 1,
  highlightHeadings: false,
  highlightLinks: false,
  dyslexiaFont: false,
  letterSpacing: false,
  lineHeight: false,
  fontWeight: false,
  contrast: false,
  saturation: false,
  monochrome: false,
  textSimplifier: false,
  pageStructure: false,
  keyboardNav: false,
  darkMode: false,
  hideImages: false,
  readingGuide: false,
  stopAnimations: false,
  largeCursor: false,
  largeWidget: false,
  textColor: '',
  titleColor: '',
  backgroundColor: '',
}
