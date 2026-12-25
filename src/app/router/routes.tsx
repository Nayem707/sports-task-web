import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PageSkeleton } from '@/shared/ui/Feedback'
import { RequireAuth } from '@/app/router/guards'
import { PublicLayout } from '@/app/layouts/PublicLayout'
import { LegacyApplyRedirect, LegacyEventRedirect } from '@/app/router/LegacyEventRedirect'

const HomePage = lazy(() => import('@/pages/home'))
const EventsListPage = lazy(() => import('@/pages/events').then((module) => ({ default: module.EventsListPage })))
const EventDetailPage = lazy(() => import('@/pages/events').then((module) => ({ default: module.EventDetailPage })))
const ApplyPage = lazy(() => import('@/pages/admission').then((module) => ({ default: module.ApplyPage })))
const ApplicationCopyPage = lazy(() =>
  import('@/pages/admission').then((module) => ({ default: module.ApplicationCopyPage })),
)
const ApplicationLookupPage = lazy(() =>
  import('@/pages/admission').then((module) => ({ default: module.ApplicationLookupPage })),
)
const AddGamePage = lazy(() => import('@/pages/admission').then((module) => ({ default: module.AddGamePage })))
const ApplicantPaymentPage = lazy(() =>
  import('@/pages/payment').then((module) => ({ default: module.ApplicantPaymentPage })),
)
const PaymentLookupPage = lazy(() =>
  import('@/pages/payment').then((module) => ({ default: module.PaymentLookupPage })),
)
const PaymentGatewayPage = lazy(() =>
  import('@/pages/payment').then((module) => ({ default: module.PaymentGatewayPage })),
)
const ResultsPage = lazy(() => import('@/pages/results'))
const LoginPage = lazy(() => import('@/pages/auth'))
const DashboardPage = lazy(() => import('@/pages/dashboard'))
const FeePaymentPage = lazy(() => import('@/pages/payment').then((module) => ({ default: module.FeePaymentPage })))
const MediaPage = lazy(() => import('@/pages/media'))
const AboutPage = lazy(() => import('@/pages/about'))
const SportsPage = lazy(() => import('@/pages/sports'))
const SportDetailPage = lazy(() => import('@/pages/sports').then((module) => ({ default: module.SportDetailPage })))
const GalleryPage = lazy(() => import('@/pages/gallery'))
const GalleryEventPage = lazy(() => import('@/pages/gallery').then((module) => ({ default: module.GalleryEventPage })))
const NoticesPage = lazy(() => import('@/pages/notices'))
const ContactPage = lazy(() => import('@/pages/contact'))
const ComplainPage = lazy(() => import('@/pages/complain'))
const OrganizationPage = lazy(() =>
  import('@/pages/registration').then((module) => ({ default: module.OrganizationPage })),
)
const RecommendTalentPage = lazy(() =>
  import('@/pages/registration').then((module) => ({ default: module.RecommendTalentPage })),
)
const NotFoundPage = lazy(() => import('@/pages/errors').then((module) => ({ default: module.NotFoundPage })))
const RouteErrorPage = lazy(() => import('@/pages/errors').then((module) => ({ default: module.RouteErrorPage })))

function LazyPage({ children }: { children: ReactNode }) {
  return <Suspense fallback={<PageSkeleton label="Loading" />}>{children}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    errorElement: (
      <LazyPage>
        <RouteErrorPage />
      </LazyPage>
    ),
    children: [
      { index: true, element: <LazyPage><HomePage /></LazyPage> },
      { path: 'events', element: <LazyPage><EventsListPage /></LazyPage> },
      { path: 'events/details/:eventId', element: <LazyPage><EventDetailPage /></LazyPage> },
      { path: 'events/apply/:eventId', element: <LazyPage><ApplyPage /></LazyPage> },
      { path: 'events/:eventId', element: <LegacyEventRedirect /> },
      { path: 'apply/:eventId', element: <LegacyApplyRedirect /> },
      { path: 'application/copy', element: <LazyPage><ApplicationLookupPage /></LazyPage> },
      { path: 'application/add-game', element: <LazyPage><AddGamePage /></LazyPage> },
      { path: 'application/:applicationId/copy', element: <LazyPage><ApplicationCopyPage /></LazyPage> },
      { path: 'payment', element: <LazyPage><PaymentLookupPage /></LazyPage> },
      { path: 'payment/gateway/:paymentId', element: <LazyPage><PaymentGatewayPage /></LazyPage> },
      { path: 'payment/:applicationId', element: <LazyPage><ApplicantPaymentPage /></LazyPage> },
      { path: 'results', element: <LazyPage><ResultsPage /></LazyPage> },
      { path: 'login', element: <LazyPage><LoginPage /></LazyPage> },
      { path: 'media/results', element: <LazyPage><MediaPage /></LazyPage> },
      { path: 'about', element: <LazyPage><AboutPage /></LazyPage> },
      { path: 'sports', element: <LazyPage><SportsPage /></LazyPage> },
      { path: 'sports/:sportId', element: <LazyPage><SportDetailPage /></LazyPage> },
      { path: 'gallery', element: <LazyPage><GalleryPage /></LazyPage> },
      { path: 'gallery/:eventId', element: <LazyPage><GalleryEventPage /></LazyPage> },
      { path: 'notices', element: <LazyPage><NoticesPage /></LazyPage> },
      { path: 'contact', element: <LazyPage><ContactPage /></LazyPage> },
      { path: 'complain', element: <LazyPage><ComplainPage /></LazyPage> },
      { path: 'registration/organization', element: <LazyPage><OrganizationPage /></LazyPage> },
      { path: 'registration/recommend-talent', element: <LazyPage><RecommendTalentPage /></LazyPage> },
      {
        path: 'dashboard',
        element: <RequireAuth />,
        children: [
          { index: true, element: <LazyPage><DashboardPage /></LazyPage> },
          { path: 'fees', element: <LazyPage><FeePaymentPage /></LazyPage> },
        ],
      },
      { path: 'events/running', element: <Navigate to="/events" replace /> },
      { path: 'events/running/:eventId/details', element: <LegacyEventRedirect /> },
      { path: 'events/results', element: <Navigate to="/results" replace /> },
      { path: 'custom/login', element: <Navigate to="/login" replace /> },
      { path: 'application/download-applicant-copy', element: <Navigate to="/application/copy" replace /> },
      { path: 'complain/new', element: <Navigate to="/complain" replace /> },
      { path: 'events/registered/organization', element: <Navigate to="/registration/organization" replace /> },
      { path: 'recommend-talent', element: <Navigate to="/registration/recommend-talent" replace /> },
      { path: '*', element: <LazyPage><NotFoundPage /></LazyPage> },
    ],
  },
])
