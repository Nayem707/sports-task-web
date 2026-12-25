export const pageImports = {
  home: () => import('../../pages/HomePage'),
  events: () => import('../../pages/EventsPage'),
  eventDetails: () => import('../../pages/EventDetailsPage'),
  apply: () => import('../../pages/ApplyPage'),
  applicationCopy: () => import('../../pages/ApplicationCopyPage'),
  applicationLookup: () => import('../../pages/ApplicationLookupPage'),
  payment: () => import('../../pages/PaymentPage'),
  paymentLookup: () => import('../../pages/PaymentLookupPage'),
  paymentGateway: () => import('../../pages/PaymentGatewayPage'),
  results: () => import('../../pages/ResultsPage'),
  login: () => import('../../pages/LoginPage'),
  dashboard: () => import('../../pages/DashboardPage'),
  fees: () => import('../../pages/FeesPage'),
  media: () => import('../../pages/MediaResultsPage'),
  about: () => import('../../pages/AboutPage'),
  sports: () => import('../../pages/SportsPage'),
  notices: () => import('../../pages/NoticesPage'),
  contact: () => import('../../pages/ContactPage'),
  complain: () => import('../../pages/ComplainPage'),
}

export function prefetch(loader: () => Promise<unknown>): void {
  void loader()
}
