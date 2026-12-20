import { createContext, useContext, useState, useEffect, type ReactNode } from 'react'
import axios from 'axios'
import { getMe } from '../services/authService'

import type { AuthUser } from '../services/api'

function isAuthUser(value: unknown): value is AuthUser {
  if (!value || typeof value !== 'object') return false
  return (
    'id' in value &&
    typeof value.id === 'number' &&
    'fullName' in value &&
    typeof value.fullName === 'string' &&
    'email' in value &&
    typeof value.email === 'string'
  )
}

interface AuthContextType {
  user: AuthUser | null
  token: string | null
  login: (token: string, user: AuthUser) => void
  logout: () => void
  isAuthenticated: boolean
  initializing: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    const clearSession = () => {
      localStorage.removeItem('tf_token')
      localStorage.removeItem('tf_user')
      setToken(null)
      setUser(null)
    }

    const onUnauthorized = () => clearSession()
    window.addEventListener('tf:unauthorized', onUnauthorized)

    const initializeSession = async () => {
      const storedToken = localStorage.getItem('tf_token')
      const storedUser = localStorage.getItem('tf_user')
      if (!storedToken) {
        setInitializing(false)
        return
      }

      setToken(storedToken)
      if (storedUser) {
        try {
          const cachedUser: unknown = JSON.parse(storedUser)
          if (isAuthUser(cachedUser)) setUser(cachedUser)
          else localStorage.removeItem('tf_user')
        } catch {
          localStorage.removeItem('tf_user')
        }
      }

      try {
        const { data } = await getMe()
        setUser(data)
        localStorage.setItem('tf_user', JSON.stringify(data))
      } catch (error) {
        if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
          clearSession()
        }
      } finally {
        setInitializing(false)
      }
    }

    void initializeSession()
    return () => window.removeEventListener('tf:unauthorized', onUnauthorized)
  }, [])

  const login = (tkn: string, u: AuthUser) => {
    localStorage.setItem('tf_token', tkn)
    localStorage.setItem('tf_user', JSON.stringify(u))
    setToken(tkn)
    setUser(u)
  }

  const logout = () => {
    localStorage.removeItem('tf_token')
    localStorage.removeItem('tf_user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, initializing }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
