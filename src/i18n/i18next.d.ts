import type common from '@/i18n/locales/en/common.json'
import type about from '@/i18n/locales/en/about.json'
import type events from '@/i18n/locales/en/events.json'
import type admission from '@/i18n/locales/en/admission.json'
import type payments from '@/i18n/locales/en/payments.json'
import type dashboard from '@/i18n/locales/en/dashboard.json'

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common'
    returnNull: false
    resources: {
      common: typeof common
      about: typeof about
      events: typeof events
      admission: typeof admission
      payments: typeof payments
      dashboard: typeof dashboard
    }
  }
}
