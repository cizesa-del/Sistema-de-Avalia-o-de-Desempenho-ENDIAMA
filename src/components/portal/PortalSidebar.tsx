'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Activity, Mountain, Bell, FileText,
  Users, ShieldCheck, Settings, Plug, ChevronLeft, ChevronRight,
  Gem, LogOut, AlertTriangle
} from 'lucide-react'
import { usePortalAuth } from '@/contexts/PortalAuthContext'
import { alerts } from '@/data/miningData'
import clsx from 'clsx'

const nav = [
  { href: '/portal/dashboard',     label: 'Dashboard',       icon: LayoutDashboard, roles: ['admin','gestor','analista','utilizador'] },
  { href: '/portal/operacoes',     label: 'Operações',       icon: Activity,        roles: ['admin','gestor','analista','utilizador'] },
  { href: '/portal/minas',         label: 'Minas',           icon: Mountain,        roles: ['admin','gestor','analista','utilizador'] },
  { href: '/portal/alertas',       label: 'Alertas',         icon: Bell,            roles: ['admin','gestor','analista'] },
  { href: '/portal/relatorios',    label: 'Relatórios',      icon: FileText,        roles: ['admin','gestor','analista'] },
  { href: '/portal/utilizadores',  label: 'Utilizadores',    icon: Users,           roles: ['admin'] },
  { href: '/portal/auditoria',     label: 'Auditoria',       icon: ShieldCheck,     roles: ['admin'] },
  { href: '/portal/sap',           label: 'Integração SAP',  icon: Plug,            roles: ['admin','gestor'] },
  { href: '/portal/configuracoes', label: 'Configurações',   icon: Settings,        roles: ['admin'] },
]

export default function PortalSidebar() {
  const pathname = usePathname()
  const { user, logout } = usePortalAuth()
  const [collapsed, setCollapsed] = useState(false)

  const openAlerts = alerts.filter(a => a.status === 'open').length
  const criticalAlerts = alerts.filter(a => a.severity === 'critical' && a.status === 'open').length

  const visibleNav = nav.filter(item =>
    user ? item.roles.includes(user.role) : false
  )

  return (
    <aside
      className={clsx(
        'flex flex-col h-full transition-all duration-300 shrink-0',
        collapsed ? 'w-16' : 'w-64'
      )}
      style={{ background: '#0D1F3C', borderRight: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center justify-center w-9 h-9 rounded-xl shrink-0" style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}>
          <Gem size={18} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <p className="text-white font-bold text-sm leading-none">Portal Mineiro</p>
            <p className="text-slate-400 text-xs mt-0.5">ENDIAMA E.P.</p>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors shrink-0"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-0.5 px-2">
        {visibleNav.map(item => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/')
          const isAlerts = item.href === '/portal/alertas'
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium group relative',
                active
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
              style={active ? { background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.2)' } : {}}
            >
              <item.icon size={18} className="shrink-0" />
              {!collapsed && <span>{item.label}</span>}
              {isAlerts && openAlerts > 0 && (
                <span
                  className={clsx(
                    'ml-auto text-xs font-bold rounded-full px-1.5 py-0.5 leading-none',
                    criticalAlerts > 0 ? 'bg-red-500 text-white' : 'bg-amber-500 text-white'
                  )}
                >
                  {openAlerts}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User + Logout */}
      {user && (
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }} className="p-3">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg,#3B82F6,#1D4ED8)' }}>
              {user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-white text-xs font-semibold truncate">{user.name.split(' ').slice(0, 2).join(' ')}</p>
                <p className="text-slate-400 text-xs capitalize">{user.role}</p>
              </div>
            )}
            {!collapsed && (
              <button
                onClick={logout}
                title="Sair"
                className="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-red-400/10 transition-colors"
              >
                <LogOut size={14} />
              </button>
            )}
          </div>
          {collapsed && (
            <button
              onClick={logout}
              title="Sair"
              className="w-full flex items-center justify-center text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-400/10 transition-colors mt-1"
            >
              <LogOut size={14} />
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
