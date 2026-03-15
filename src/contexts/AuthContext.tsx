'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { User, UserRole } from '@/lib/types'
import { mockUsers } from '@/data/mockData'

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  switchRole: (role: UserRole) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('endiama_user')
    if (stored) {
      setUser(JSON.parse(stored))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    const found = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase() && u.status === 'ativo')
    if (found && password.length >= 4) {
      setUser(found)
      localStorage.setItem('endiama_user', JSON.stringify(found))
      setIsLoading(false)
      return true
    }
    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('endiama_user')
  }

  const switchRole = (role: UserRole) => {
    const roleUser = mockUsers.find(u => u.role === role && u.status === 'ativo')
    if (roleUser) {
      setUser(roleUser)
      localStorage.setItem('endiama_user', JSON.stringify(roleUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
