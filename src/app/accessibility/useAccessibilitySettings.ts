import { useCallback, useEffect, useState } from 'react'
import {
  applyAccessibilitySettings,
  clearAccessibilitySettings,
  fontPercent,
  loadSettings,
  saveSettings,
  PROFILE_PRESETS,
} from '@/app/accessibility/applySettings'
import {
  DEFAULT_SETTINGS,
  type AccessibilitySettings,
  type ColorPickerKey,
  type ProfileId,
  type ToggleKey,
} from '@/app/accessibility/types'

export function useAccessibilitySettings() {
  const [settings, setSettings] = useState<AccessibilitySettings>(() =>
    typeof window === 'undefined' ? { ...DEFAULT_SETTINGS } : loadSettings(),
  )

  useEffect(() => {
    applyAccessibilitySettings(settings)
    saveSettings(settings)
  }, [settings])

  const updateSetting = useCallback(<K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
    setSettings((current) => ({ ...current, [key]: value }))
  }, [])

  const toggleSetting = useCallback((key: ToggleKey) => {
    setSettings((current) => ({ ...current, [key]: !current[key] }))
  }, [])

  const setColor = useCallback((key: ColorPickerKey, value: string) => {
    setSettings((current) => ({ ...current, [key]: value }))
  }, [])

  const setProfile = useCallback((profile: ProfileId) => {
    setSettings((current) => {
      if (current.profile === profile) return { ...DEFAULT_SETTINGS }
      return { ...DEFAULT_SETTINGS, ...PROFILE_PRESETS[profile], profile }
    })
  }, [])

  const resetSettings = useCallback(() => {
    clearAccessibilitySettings()
    setSettings({ ...DEFAULT_SETTINGS })
  }, [])

  return {
    settings,
    fontPercent: `${fontPercent(settings.fontSizeLevel)}%`,
    updateSetting,
    toggleSetting,
    setColor,
    setProfile,
    resetSettings,
  }
}
