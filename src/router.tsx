import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { AdminLayout } from './components/admin/AdminLayout'
import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { CoursesPage } from './pages/CoursesPage'
import { CoursePlayerPage } from './pages/CoursePlayerPage'
import { HistoryPage } from './pages/HistoryPage'
import { CertificatesPage } from './pages/CertificatesPage'
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage'
import { WhiteLabelPage } from './pages/admin/WhiteLabelPage'
import { CdnPage } from './pages/admin/CdnPage'
import { VideoPage } from './pages/admin/VideoPage'
import { EmailPage, PaymentPage, SecurityPage } from './pages/admin/SettingsPages'
import { UsersPage, AdminCoursesPage, PlansPage } from './pages/admin/ContentPages'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },

  // ── Student area ──
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard',    element: <DashboardPage /> },
      { path: 'courses',      element: <CoursesPage /> },
      { path: 'courses/:id',   element: <CoursePlayerPage /> },
      { path: 'history',      element: <HistoryPage /> },
      { path: 'certificates', element: <CertificatesPage /> },
    ],
  },

  // ── Admin area ──
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true,           element: <AdminDashboardPage /> },
      { path: 'whitelabel',    element: <WhiteLabelPage /> },
      { path: 'cdn',           element: <CdnPage /> },
      { path: 'video',         element: <VideoPage /> },
      { path: 'email',         element: <EmailPage /> },
      { path: 'payment',       element: <PaymentPage /> },
      { path: 'security',      element: <SecurityPage /> },
      { path: 'users',         element: <UsersPage /> },
      { path: 'courses',       element: <AdminCoursesPage /> },
      { path: 'plans',         element: <PlansPage /> },
    ],
  },

  { path: '*', element: <Navigate to="/dashboard" replace /> },
])
