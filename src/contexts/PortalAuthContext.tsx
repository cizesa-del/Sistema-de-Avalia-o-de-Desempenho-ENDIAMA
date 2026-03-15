'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import type { PortalUser, PortalUserRole } from '@/lib/portal-types'
import { portalUsers } from '@/data/miningData'

interface PortalAuthContextType {
  user: PortalUser | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  switchRole: (role: PortalUserRole) => void
  isLoading: boolean
  hasPermission: (module: string, action: 'read' | 'write' | 'delete' | 'export') => boolean
}

const PortalAuthContext = createContext<PortalAuthContextType | undefined>(undefined)

const STORAGE_KEY = 'portal_mineiro_user'

export function PortalAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<PortalUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) setUser(JSON.parse(stored))
    } catch {}
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    // Simulate network latency
    await new Promise(r => setTimeout(r, 900))
    const found = portalUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.active
    )
    if (found && password.length >= 4) {
      const withLogin: PortalUser = { ...found, lastLogin: new Date().toISOString() }
      setUser(withLogin)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(withLogin))
      setIsLoading(false)
      return true
    }
    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const switchRole = (role: PortalUserRole) => {
    const target = portalUsers.find(u => u.role === role && u.active)
    if (target) {
      setUser(target)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(target))
    }
  }

  const hasPermission = (module: string, action: 'read' | 'write' | 'delete' | 'export') => {
    if (!user) return false
    if (user.role === 'admin') return true
    const perm = user.permissions.find(p => p.module === module)
    return perm ? perm.actions.includes(action) : false
  }

  return (
    <PortalAuthContext.Provider value={{ user, login, logout, switchRole, isLoading, hasPermission }}>
      {children}
    </PortalAuthContext.Provider>
  )
}

export function usePortalAuth() {
  const ctx = useContext(PortalAuthContext)
  if (!ctx) throw new Error('usePortalAuth must be inside PortalAuthProvider')
  return ctx
}
