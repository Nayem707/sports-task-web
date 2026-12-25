import type { BackendModule, ReadCallback } from 'i18next'
import type { AppLocale, AppNamespace } from '@/i18n/config'
import { namespaces, supportedLngs } from '@/i18n/config'

type LocaleLoader = () => Promise<{ default: Record<string, unknown> }>

const loaders: Record<AppLocale, Record<Exclude<AppNamespace, 'common'>, LocaleLoader>> = {
  en: {
    about: () => import('@/i18n/locales/en/about.json'),
    events: () => import('@/i18n/locales/en/events.json'),
    admission: () => import('@/i18n/locales/en/admission.json'),
    payments: () => import('@/i18n/locales/en/payments.json'),
    dashboard: () => import('@/i18n/locales/en/dashboard.json'),
  },
  bn: {
    about: () => import('@/i18n/locales/bn/about.json'),
    events: () => import('@/i18n/locales/bn/events.json'),
    admission: () => import('@/i18n/locales/bn/admission.json'),
    payments: () => import('@/i18n/locales/bn/payments.json'),
    dashboard: () => import('@/i18n/locales/bn/dashboard.json'),
  },
}

function isSupportedLng(value: string): value is AppLocale {
  return (supportedLngs as readonly string[]).includes(value)
}

function isLazyNamespace(value: string): value is Exclude<AppNamespace, 'common'> {
  return value !== 'common' && (namespaces as readonly string[]).includes(value)
}

export const localeBackend: BackendModule = {
  type: 'backend',
  init() {
    return undefined
  },
  read(language: string, namespace: string, callback: ReadCallback) {
    if (!isSupportedLng(language) || !isLazyNamespace(namespace)) {
      callback(new Error(`Unknown locale resource ${language}/${namespace}`), false)
      return
    }
    void loaders[language][namespace]()
      .then((mod) => callback(null, mod.default))
      .catch((error: unknown) => {
        callback(error instanceof Error ? error : new Error(String(error)), false)
      })
  },
}
