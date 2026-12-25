import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import type { Locale, LocalizedText } from '@/shared/types/common.types'
import type { AppNamespace } from '@/i18n/config'
import { persistLocale } from '@/i18n/detector'
import { normalizeLocale } from '@/i18n/detector'

export function useLocale(ns: AppNamespace | readonly AppNamespace[] = 'common') {
  const namespaces = (Array.isArray(ns) ? ns : [ns]) as AppNamespace[]
  const { t, i18n } = useTranslation(namespaces)
  const locale = normalizeLocale(i18n.resolvedLanguage ?? i18n.language)

  const setLocale = useCallback(
    (next: Locale) => {
      persistLocale(next)
      void i18n.changeLanguage(next)
    },
    [i18n],
  )

  const localize = useCallback((value: LocalizedText) => value[locale], [locale])

  return {
    locale,
    setLocale,
    t,
    isBn: locale === 'bn',
    localize,
  }
}
