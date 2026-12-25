export const pageImports = {
  home: () => import('@/pages/home'),
  events: () => import('@/pages/events'),
  eventDetails: () => import('@/pages/events'),
  apply: () => import('@/pages/admission'),
  applicationCopy: () => import('@/pages/admission'),
  applicationLookup: () => import('@/pages/admission'),
  addGame: () => import('@/pages/admission'),
  payment: () => import('@/pages/payment'),
  paymentLookup: () => import('@/pages/payment'),
  paymentGateway: () => import('@/pages/payment'),
  results: () => import('@/pages/results'),
  login: () => import('@/pages/auth'),
  dashboard: () => import('@/pages/dashboard'),
  fees: () => import('@/pages/payment'),
  media: () => import('@/pages/media'),
  about: () => import('@/pages/about'),
  sports: () => import('@/pages/sports'),
  gallery: () => import('@/pages/gallery'),
  notices: () => import('@/pages/notices'),
  contact: () => import('@/pages/contact'),
  complain: () => import('@/pages/complain'),
  organization: () => import('@/pages/registration'),
  recommendTalent: () => import('@/pages/registration'),
}

export function prefetch(loader: () => Promise<unknown>): void {
  void loader()
}
