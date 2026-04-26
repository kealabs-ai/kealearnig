import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../types'
import { mockUser, mockAdmin } from '../data/mock'

interface AuthContextType {
  user: User | null
  isAdmin: boolean
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = async (email: string, _password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800))
    if (email === 'admin@kealearning.com') { setUser(mockAdmin); return true }
    if (email === mockUser.email || email === 'aluno@kealearning.com') { setUser(mockUser); return true }
    return false
  }

  const logout = () => setUser(null)

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
