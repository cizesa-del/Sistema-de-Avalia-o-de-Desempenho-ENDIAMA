'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Users, Building2, FileText, ClipboardList,
  BarChart3, Settings, ChevronLeft, ChevronRight, Bell,
  LogOut, Shield, ChevronDown
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { UserRole } from '@/lib/types'
import ENDIAMALogo from './ENDIAMALogo'
import clsx from 'clsx'

interface NavItem {
  href: string
  label: string
  icon: React.ElementType
  roles: UserRole[]
  badge?: number
}

const navItems: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'rh', 'gestor', 'colaborador'] },
  { href: '/colaboradores', label: 'Colaboradores', icon: Users, roles: ['admin', 'rh', 'gestor'] },
  { href: '/departamentos', label: 'Departamentos', icon: Building2, roles: ['admin', 'rh'] },
  { href: '/formularios', label: 'Formulários', icon: FileText, roles: ['admin', 'rh'] },
  { href: '/avaliacoes', label: 'Avaliações', icon: ClipboardList, roles: ['admin', 'rh', 'gestor', 'colaborador'] },
  { href: '/relatorios', label: 'Relatórios', icon: BarChart3, roles: ['admin', 'rh', 'gestor'] },
  { href: '/configuracoes', label: 'Configurações', icon: Settings, roles: ['admin'] },
]

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrador',
  rh: 'Recursos Humanos',
  gestor: 'Gestor',
  colaborador: 'Colaborador',
}

const roleColors: Record<UserRole, string> = {
  admin: 'bg-red-500',
  rh: 'bg-blue-500',
  gestor: 'bg-purple-500',
  colaborador: 'bg-orange-500',
}

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const [roleMenuOpen, setRoleMenuOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout, switchRole } = useAuth()

  if (!user) return null

  const visibleItems = navItems.filter(item => item.roles.includes(user.role))

  return (
    <aside
      className={clsx(
        'h-screen flex flex-col bg-endiama-green transition-all duration-300 relative z-50',
        collapsed ? 'w-16' : 'w-64'
      )}
      style={{ background: 'linear-gradient(180deg, #0B7A4B 0%, #085c38 100%)' }}
    >
      {/* Logo area */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-700 min-h-[72px]">
        {!collapsed && (
          <div className="flex-1 flex items-center">
            <ENDIAMALogo size="sm" />
          </div>
        )}
        {collapsed && (
          <div className="flex-1 flex justify-center">
            <ENDIAMALogo size="sm" variant="icon" />
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1.5 rounded-lg text-green-200 hover:bg-green-700 transition-colors shrink-0"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {visibleItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-white text-endiama-green shadow-md'
                      : 'text-green-100 hover:bg-green-700 hover:text-white'
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  <Icon size={20} className="shrink-0" />
                  {!collapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                  {!collapsed && item.badge && (
                    <span className="ml-auto bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Role switcher (demo mode) */}
      {!collapsed && (
        <div className="px-2 py-2 border-t border-green-700">
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-green-100 hover:bg-green-700 text-xs font-medium transition-colors"
            >
              <Shield size={14} />
              <span>Demo: {roleLabels[user.role]}</span>
              <ChevronDown size={12} className="ml-auto" />
            </button>
            {roleMenuOpen && (
              <div className="absolute bottom-full left-0 mb-1 w-full bg-white rounded-lg shadow-xl border overflow-hidden z-50">
                {(Object.keys(roleLabels) as UserRole[]).map(role => (
                  <button
                    key={role}
                    onClick={() => { switchRole(role); setRoleMenuOpen(false) }}
                    className={clsx(
                      'w-full flex items-center gap-2 px-3 py-2 text-xs text-left hover:bg-gray-50 transition-colors',
                      user.role === role && 'bg-green-50 font-semibold text-endiama-green'
                    )}
                  >
                    <span className={clsx('w-2 h-2 rounded-full', roleColors[role])} />
                    {roleLabels[role]}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* User profile */}
      <div className={clsx('border-t border-green-700 p-3', collapsed && 'flex justify-center')}>
        {!collapsed ? (
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-endiama-gold flex items-center justify-center shrink-0">
              <span className="text-white font-bold text-sm">
                {user.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-sm font-semibold truncate">{user.name.split(' ').slice(-2).join(' ')}</p>
              <p className="text-green-300 text-xs truncate">{roleLabels[user.role]}</p>
            </div>
            <button
              onClick={logout}
              className="p-1.5 text-green-300 hover:text-white hover:bg-green-700 rounded-lg transition-colors"
              title="Terminar Sessão"
            >
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <button
            onClick={logout}
            className="p-2 text-green-300 hover:text-white hover:bg-green-700 rounded-lg transition-colors"
            title="Terminar Sessão"
          >
            <LogOut size={18} />
          </button>
        )}
      </div>
    </aside>
  )
}
