import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider, useAuth } from './context/AuthContext'
import AIChatWidget from './components/AIChatWidget'

// ─── Layout ───────────────────────────────────────────────────────────────────────
import MainLayout from './components/Layout/MainLayout'
import AdminLayout from './components/Layout/AdminLayout'

// ─── Lazy-loaded pages ────────────────────────────────────────────────────────────
const LandingPage        = lazy(() => import('./pages/LandingPage'))
const LoginPage          = lazy(() => import('./pages/LoginPage'))
const RegisterPage       = lazy(() => import('./pages/RegisterPage'))
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'))
const DashboardPage      = lazy(() => import('./pages/DashboardPage'))
const SearchPage         = lazy(() => import('./pages/SearchPage'))
const BookDetailPage     = lazy(() => import('./pages/BookDetailPage'))
const RecommendationsPage= lazy(() => import('./pages/RecommendationsPage'))
const MoodPage           = lazy(() => import('./pages/MoodPage'))
const SyllabusPage       = lazy(() => import('./pages/SyllabusPage'))
const ReservationsPage   = lazy(() => import('./pages/ReservationsPage'))
const ReviewsPage        = lazy(() => import('./pages/ReviewsPage'))
const NotificationsPage  = lazy(() => import('./pages/NotificationsPage'))
const ProfilePage        = lazy(() => import('./pages/ProfilePage'))
const SettingsPage       = lazy(() => import('./pages/SettingsPage'))
const StudyPlannerPage   = lazy(() => import('./pages/StudyPlannerPage'))
const AdminDashboard     = lazy(() => import('./pages/admin/AdminDashboard'))
const AdminBooks         = lazy(() => import('./pages/admin/AdminBooks'))
const AdminUsers         = lazy(() => import('./pages/admin/AdminUsers'))
const LibrarianDashboard = lazy(() => import('./pages/librarian/LibrarianDashboard'))
const AboutPage          = lazy(() => import('./pages/AboutPage'))
const ContactPage        = lazy(() => import('./pages/ContactPage'))
const NotFoundPage       = lazy(() => import('./pages/NotFoundPage'))

// ─── Loading fallback ─────────────────────────────────────────────────────────────
const Loader = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-dark-bg">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">Loading LibraAI…</p>
    </div>
  </div>
)

// ─── Protected Route ──────────────────────────────────────────────────────────────
function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { isAuthenticated, user, isLoading } = useAuth()
  if (isLoading) return <Loader />
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (roles && user && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

// ─── Public Route (redirect if logged in) ────────────────────────────────────────
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <Loader />
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

// ─── App ──────────────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="/forgot-password" element={<PublicRoute><ForgotPasswordPage /></PublicRoute>} />

        {/* Main app (all authenticated roles) */}
        <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
          <Route path="/dashboard"       element={<DashboardPage />} />
          <Route path="/search"          element={<SearchPage />} />
          <Route path="/books/:id"       element={<BookDetailPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/mood"            element={<MoodPage />} />
          <Route path="/syllabus"        element={<SyllabusPage />} />
          <Route path="/reservations"    element={<ReservationsPage />} />
          <Route path="/reviews/:bookId" element={<ReviewsPage />} />
          <Route path="/notifications"   element={<NotificationsPage />} />
          <Route path="/profile"         element={<ProfilePage />} />
          <Route path="/settings"        element={<SettingsPage />} />
          <Route path="/study-planner"   element={<StudyPlannerPage />} />
        </Route>

        {/* Admin */}
        <Route element={<ProtectedRoute roles={['admin']}><AdminLayout /></ProtectedRoute>}>
          <Route path="/admin"           element={<AdminDashboard />} />
          <Route path="/admin/books"     element={<AdminBooks />} />
          <Route path="/admin/users"     element={<AdminUsers />} />
        </Route>

        {/* Librarian */}
        <Route path="/librarian" element={<ProtectedRoute roles={['librarian', 'admin']}><LibrarianDashboard /></ProtectedRoute>} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppRoutes />
        <AIChatWidget />
      </AuthProvider>
    </ThemeProvider>
  )
}
