'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { usePortalAuth } from '@/contexts/PortalAuthContext'
import PortalSidebar from '@/components/portal/PortalSidebar'
import PortalHeader from '@/components/portal/PortalHeader'

export default function PortalMainLayout({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = usePortalAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) router.replace('/portal/login')
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0A1628' }}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-300 font-medium">Portal Mineiro · A carregar…</p>
        </div>
      </div>
    )
  }

  if (!user) return null

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#0A1628' }}>
      <PortalSidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <PortalHeader />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
