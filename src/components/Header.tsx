'use client'

import React, { useState } from 'react'
import { Bell, Search, ChevronDown, CheckCircle } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { mockNotifications } from '@/data/mockData'
import clsx from 'clsx'

interface HeaderProps {
  title: string
  subtitle?: string
}

export default function Header({ title, subtitle }: HeaderProps) {
  const { user } = useAuth()
  const [notifOpen, setNotifOpen] = useState(false)
  const userNotifs = mockNotifications.filter(n => n.userId === user?.id)
  const unreadCount = userNotifs.filter(n => !n.read).length

  const notifTypeColors = {
    avaliacao_iniciada: 'bg-blue-100 text-blue-700',
    avaliacao_pendente: 'bg-yellow-100 text-yellow-700',
    avaliacao_concluida: 'bg-green-100 text-green-700',
  }

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
      <div>
        <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2 text-sm text-gray-500 w-56">
          <Search size={16} />
          <span>Pesquisar...</span>
        </div>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 text-gray-500 hover:text-endiama-green hover:bg-green-50 rounded-xl transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border z-50 overflow-hidden">
                <div className="px-4 py-3 border-b flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Notificações</h3>
                  {unreadCount > 0 && (
                    <span className="text-xs bg-red-100 text-red-600 font-medium px-2 py-0.5 rounded-full">
                      {unreadCount} não lidas
                    </span>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto divide-y">
                  {userNotifs.length === 0 && (
                    <p className="text-sm text-gray-500 text-center py-6">Sem notificações</p>
                  )}
                  {userNotifs.map(n => (
                    <div key={n.id} className={clsx('px-4 py-3', !n.read && 'bg-green-50')}>
                      <div className="flex items-start gap-3">
                        <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium mt-0.5 shrink-0', notifTypeColors[n.type])}>
                          {n.type === 'avaliacao_iniciada' ? 'Início' : n.type === 'avaliacao_pendente' ? 'Pendente' : 'Concluída'}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{n.message}</p>
                        </div>
                        {!n.read && <div className="w-2 h-2 bg-endiama-green rounded-full shrink-0 mt-1.5 ml-auto" />}
                      </div>
                    </div>
                  ))}
                </div>
                {userNotifs.length > 0 && (
                  <div className="px-4 py-2 border-t">
                    <button className="text-xs text-endiama-green hover:underline flex items-center gap-1">
                      <CheckCircle size={12} /> Marcar todas como lidas
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* User avatar */}
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-9 h-9 rounded-full bg-endiama-green flex items-center justify-center">
            <span className="text-white font-bold text-sm">
              {user?.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
            </span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-gray-900 leading-none">
              {user?.name.split(' ').slice(-2).join(' ')}
            </p>
            <p className="text-xs text-gray-500">{user?.position}</p>
          </div>
          <ChevronDown size={14} className="text-gray-400" />
        </div>
      </div>
    </header>
  )
}
