'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Bell, RefreshCw, Calendar, ChevronDown } from 'lucide-react'
import { usePortalAuth } from '@/contexts/PortalAuthContext'
import { alerts } from '@/data/miningData'
import type { PortalUserRole } from '@/lib/portal-types'
import clsx from 'clsx'

const pageTitles: Record<string, string> = {
  '/portal/dashboard':    'Dashboard Executivo',
  '/portal/operacoes':    'Monitorização Operacional',
  '/portal/minas':        'Gestão de Minas',
  '/portal/alertas':      'Alertas e Notificações',
  '/portal/relatorios':   'Relatórios e Análise',
  '/portal/utilizadores': 'Gestão de Utilizadores',
  '/portal/auditoria':    'Histórico e Auditoria',
  '/portal/sap':          'Integração SAP',
  '/portal/configuracoes':'Configurações do Sistema',
}

const roleColors: Record<PortalUserRole, string> = {
  admin:      'bg-red-500/20 text-red-300 border-red-500/30',
  gestor:     'bg-blue-500/20 text-blue-300 border-blue-500/30',
  analista:   'bg-purple-500/20 text-purple-300 border-purple-500/30',
  utilizador: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
}

const roleLabels: Record<PortalUserRole, string> = {
  admin: 'Administrador', gestor: 'Gestor', analista: 'Analista', utilizador: 'Utilizador',
}

export default function PortalHeader() {
  const pathname = usePathname()
  const { user, switchRole } = usePortalAuth()
  const [showAlerts, setShowAlerts] = useState(false)
  const [showRole, setShowRole] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const openAlerts = alerts.filter(a => a.status === 'open')
  const title = Object.entries(pageTitles).find(([k]) => pathname.startsWith(k))?.[1] ?? 'Portal Mineiro'

  const now = new Date()
  const dateStr = now.toLocaleDateString('pt-PT', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1200)
  }

  const severityColor: Record<string, string> = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-amber-500',
    low: 'bg-slate-400',
  }

  return (
    <header
      className="flex items-center gap-4 px-6 py-4 shrink-0"
      style={{ background: '#0D1F3C', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Title */}
      <div className="flex-1">
        <h1 className="text-white font-bold text-lg leading-none">{title}</h1>
        <p className="text-slate-400 text-xs mt-1 flex items-center gap-1">
          <Calendar size={11} />
          <span className="capitalize">{dateStr}</span>
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Refresh */}
        <button
          onClick={handleRefresh}
          className="p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          title="Actualizar dados"
        >
          <RefreshCw size={16} className={clsx(refreshing && 'animate-spin')} />
        </button>

        {/* Alerts bell */}
        <div className="relative">
          <button
            onClick={() => { setShowAlerts(!showAlerts); setShowRole(false) }}
            className="relative p-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <Bell size={16} />
            {openAlerts.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-slate-900" />
            )}
          </button>

          {showAlerts && (
            <div
              className="absolute right-0 top-full mt-2 w-80 rounded-2xl shadow-2xl z-50 overflow-hidden"
              style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-white font-semibold text-sm">Alertas Activos</p>
                <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">{openAlerts.length}</span>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {openAlerts.map(a => (
                  <div key={a.id} className="px-4 py-3 hover:bg-white/5 transition-colors" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                    <div className="flex items-start gap-2">
                      <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${severityColor[a.severity]}`} />
                      <div>
                        <p className="text-white text-xs font-medium leading-snug">{a.title}</p>
                        <p className="text-slate-400 text-xs mt-0.5">{a.mineName} · {new Date(a.timestamp).toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role switcher */}
        {user && (
          <div className="relative">
            <button
              onClick={() => { setShowRole(!showRole); setShowAlerts(false) }}
              className={clsx(
                'flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors',
                user ? roleColors[user.role] : ''
              )}
            >
              <span className="capitalize">{user.name.split(' ')[0]}</span>
              <span className="opacity-60">·</span>
              <span>{roleLabels[user.role]}</span>
              <ChevronDown size={12} />
            </button>

            {showRole && (
              <div
                className="absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-2xl z-50 overflow-hidden"
                style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <p className="text-slate-400 text-xs px-4 py-3 font-semibold uppercase tracking-wider" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  Trocar perfil (demo)
                </p>
                {(['admin', 'gestor', 'analista', 'utilizador'] as PortalUserRole[]).map(role => (
                  <button
                    key={role}
                    onClick={() => { switchRole(role); setShowRole(false) }}
                    className={clsx(
                      'w-full text-left px-4 py-2.5 text-sm capitalize hover:bg-white/10 transition-colors',
                      user.role === role ? 'text-amber-400 font-semibold' : 'text-slate-300'
                    )}
                  >
                    {roleLabels[role]}
                    {user.role === role && <span className="ml-2 text-xs opacity-60">● activo</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Backdrop */}
      {(showAlerts || showRole) && (
        <div className="fixed inset-0 z-40" onClick={() => { setShowAlerts(false); setShowRole(false) }} />
      )}
    </header>
  )
}
