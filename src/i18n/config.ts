export const supportedLngs = ['bn', 'en'] as const
export type AppLocale = (typeof supportedLngs)[number]

export const fallbackLng: AppLocale = 'en'
export const defaultNS = 'common'
export const namespaces = ['common', 'about', 'events', 'admission', 'payments', 'dashboard'] as const
export type AppNamespace = (typeof namespaces)[number]

export const localeStorageKey = 'i18nextLng'
export const legacyLocaleStorageKey = 'bksp.locale'
