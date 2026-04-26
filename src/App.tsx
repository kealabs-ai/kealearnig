import { RouterProvider } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { PlatformProvider } from './contexts/admin/PlatformContext'
import { ProgressProvider } from './contexts/ProgressContext'
import { router } from './router'

export default function App() {
  return (
    <AuthProvider>
      <PlatformProvider>
        <ProgressProvider>
          <RouterProvider router={router} />
        </ProgressProvider>
      </PlatformProvider>
    </AuthProvider>
  )
}
