import { Outlet, Navigate } from 'react-router-dom'
import { Sidebar } from '../components/Sidebar'
import { useAuth } from '../contexts/AuthContext'

export function AppLayout() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />

  return (
    <div className="flex min-h-screen" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)' }}>
      <Sidebar />
      {/* pt-16 = mobile top header height | pb-24 = mobile bottom nav height */}
      <main className="flex-1 overflow-auto animate-fade-up pt-16 pb-24 md:pt-0 md:pb-0">
        <Outlet />
      </main>
    </div>
  )
}
