import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { defaultNS, fallbackLng, supportedLngs } from '@/i18n/config'
import { applyDocumentLocale, detectionOptions, migrateLegacyLocale, normalizeLocale } from '@/i18n/detector'
import { localeBackend } from '@/i18n/loader'
import bnCommon from '@/i18n/locales/bn/common.json'
import enCommon from '@/i18n/locales/en/common.json'

migrateLegacyLocale()

void i18n
  .use(LanguageDetector)
  .use(localeBackend)
  .use(initReactI18next)
  .init({
    supportedLngs: [...supportedLngs],
    fallbackLng,
    defaultNS,
    ns: [defaultNS],
    partialBundledLanguages: true,
    resources: {
      en: { common: enCommon },
      bn: { common: bnCommon },
    },
    detection: detectionOptions,
    fallbackNS: 'common',
    interpolation: { escapeValue: false },
    returnNull: false,
    react: { useSuspense: true },
  })
  .then(() => {
    applyDocumentLocale(normalizeLocale(i18n.resolvedLanguage ?? i18n.language))
  })

i18n.on('languageChanged', (lng) => {
  applyDocumentLocale(normalizeLocale(lng))
})

export default i18n
