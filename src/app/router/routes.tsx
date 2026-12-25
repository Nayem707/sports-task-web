import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { PageSkeleton } from '../../shared/ui/Feedback'
import { RequireAuth } from '../layouts/DashboardLayout'
import { PublicLayout } from '../layouts/PublicLayout'
import { LegacyApplyRedirect, LegacyEventRedirect } from './LegacyEventRedirect'
import { pageImports } from './prefetch'

const HomePage = lazy(pageImports.home)
const EventsPage = lazy(pageImports.events)
const EventDetailsPage = lazy(pageImports.eventDetails)
const ApplyPage = lazy(pageImports.apply)
const ApplicationCopyPage = lazy(pageImports.applicationCopy)
const ApplicationLookupPage = lazy(pageImports.applicationLookup)
const PaymentPage = lazy(pageImports.payment)
const PaymentLookupPage = lazy(pageImports.paymentLookup)
const PaymentGatewayPage = lazy(pageImports.paymentGateway)
const ResultsPage = lazy(pageImports.results)
const LoginPage = lazy(pageImports.login)
const DashboardPage = lazy(pageImports.dashboard)
const FeesPage = lazy(pageImports.fees)
const MediaResultsPage = lazy(pageImports.media)
const AboutPage = lazy(pageImports.about)
const SportsPage = lazy(pageImports.sports)
const NoticesPage = lazy(pageImports.notices)
const ContactPage = lazy(pageImports.contact)
const ComplainPage = lazy(pageImports.complain)
const NotFoundPage = lazy(() => import('../../pages/NotFoundPage'))
const RouteErrorPage = lazy(() => import('../../pages/RouteErrorPage'))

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
      { path: 'events', element: <LazyPage><EventsPage /></LazyPage> },
      { path: 'events/details/:eventId', element: <LazyPage><EventDetailsPage /></LazyPage> },
      { path: 'events/apply/:eventId', element: <LazyPage><ApplyPage /></LazyPage> },
      { path: 'events/:eventId', element: <LegacyEventRedirect /> },
      { path: 'apply/:eventId', element: <LegacyApplyRedirect /> },
      { path: 'application/copy', element: <LazyPage><ApplicationLookupPage /></LazyPage> },
      { path: 'application/:applicationId/copy', element: <LazyPage><ApplicationCopyPage /></LazyPage> },
      { path: 'payment', element: <LazyPage><PaymentLookupPage /></LazyPage> },
      { path: 'payment/gateway/:paymentId', element: <LazyPage><PaymentGatewayPage /></LazyPage> },
      { path: 'payment/:applicationId', element: <LazyPage><PaymentPage /></LazyPage> },
      { path: 'results', element: <LazyPage><ResultsPage /></LazyPage> },
      { path: 'login', element: <LazyPage><LoginPage /></LazyPage> },
      { path: 'media/results', element: <LazyPage><MediaResultsPage /></LazyPage> },
      { path: 'about', element: <LazyPage><AboutPage /></LazyPage> },
      { path: 'sports', element: <LazyPage><SportsPage /></LazyPage> },
      { path: 'notices', element: <LazyPage><NoticesPage /></LazyPage> },
      { path: 'contact', element: <LazyPage><ContactPage /></LazyPage> },
      { path: 'complain', element: <LazyPage><ComplainPage /></LazyPage> },
      {
        path: 'dashboard',
        element: <RequireAuth />,
        children: [
          { index: true, element: <LazyPage><DashboardPage /></LazyPage> },
          { path: 'fees', element: <LazyPage><FeesPage /></LazyPage> },
        ],
      },
      { path: 'events/running', element: <Navigate to="/events" replace /> },
      { path: 'events/running/:eventId/details', element: <LegacyEventRedirect /> },
      { path: 'events/results', element: <Navigate to="/results" replace /> },
      { path: 'custom/login', element: <Navigate to="/login" replace /> },
      { path: 'application/download-applicant-copy', element: <Navigate to="/application/copy" replace /> },
      { path: 'complain/new', element: <Navigate to="/complain" replace /> },
      { path: '*', element: <LazyPage><NotFoundPage /></LazyPage> },
    ],
  },
])
