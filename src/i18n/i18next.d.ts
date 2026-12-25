import type common from './locales/en/common.json'
import type about from './locales/en/about.json'
import type events from './locales/en/events.json'
import type admission from './locales/en/admission.json'
import type payments from './locales/en/payments.json'
import type dashboard from './locales/en/dashboard.json'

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
