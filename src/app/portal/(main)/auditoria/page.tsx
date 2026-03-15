'use client'

import React, { useState } from 'react'
import { ShieldCheck, Search, Download, LogIn, Eye, FileOutput, Settings, UserPlus, Bell } from 'lucide-react'
import { auditLogs } from '@/data/miningData'
import type { PortalUserRole } from '@/lib/portal-types'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const actionIcons: Record<string, React.ReactNode> = {
  LOGIN:       <LogIn size={13} className="text-emerald-400" />,
  VIEW:        <Eye size={13} className="text-blue-400" />,
  EXPORT:      <FileOutput size={13} className="text-purple-400" />,
  GENERATE:    <FileOutput size={13} className="text-amber-400" />,
  CREATE:      <UserPlus size={13} className="text-emerald-400" />,
  ACKNOWLEDGE: <Bell size={13} className="text-amber-400" />,
  CONFIGURE:   <Settings size={13} className="text-slate-400" />,
}

const roleConfig: Record<PortalUserRole, { label: string; text: string }> = {
  admin:      { label: 'Admin',      text: 'text-red-400' },
  gestor:     { label: 'Gestor',     text: 'text-blue-400' },
  analista:   { label: 'Analista',   text: 'text-purple-400' },
  utilizador: { label: 'Utilizador', text: 'text-slate-300' },
}

const moduleColors: Record<string, string> = {
  'Autenticação': 'text-emerald-400',
  'Dashboard':    'text-blue-400',
  'Relatórios':   'text-purple-400',
  'Alertas':      'text-amber-400',
  'Operações':    'text-orange-400',
  'Utilizadores': 'text-red-400',
}

export default function AuditoriaPage() {
  const [search, setSearch]       = useState('')
  const [filterModule, setMod]    = useState('all')
  const [filterRole, setRole]     = useState<PortalUserRole | 'all'>('all')

  const modules = ['all', ...Array.from(new Set(auditLogs.map(l => l.module)))]

  const filtered = auditLogs.filter(l => {
    const matchSearch = l.userName.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.details.toLowerCase().includes(search.toLowerCase())
    const matchMod    = filterModule === 'all' || l.module === filterModule
    const matchRole   = filterRole === 'all' || l.role === filterRole
    return matchSearch && matchMod && matchRole
  })

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Eventos',  value: auditLogs.length,                                 color: 'text-white' },
          { label: 'Logins',         value: auditLogs.filter(l => l.action === 'LOGIN').length, color: 'text-emerald-400' },
          { label: 'Exportações',    value: auditLogs.filter(l => l.action === 'EXPORT' || l.action === 'GENERATE').length, color: 'text-purple-400' },
          { label: 'Utilizadores Activos', value: new Set(auditLogs.map(l => l.userId)).size, color: 'text-amber-400' },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-4" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-slate-400 text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 p-4 rounded-2xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={14} className="text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar evento…" className="bg-transparent text-white text-sm placeholder-slate-600 outline-none flex-1" />
        </div>

        <select value={filterModule} onChange={e => setMod(e.target.value)} className="px-3 py-2 rounded-xl text-sm text-white outline-none" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          {modules.map(m => <option key={m} value={m}>{m === 'all' ? 'Módulo: Todos' : m}</option>)}
        </select>

        <select value={filterRole} onChange={e => setRole(e.target.value as PortalUserRole | 'all')} className="px-3 py-2 rounded-xl text-sm text-white outline-none" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <option value="all">Perfil: Todos</option>
          {(['admin', 'gestor', 'analista', 'utilizador'] as PortalUserRole[]).map(r => (
            <option key={r} value={r}>{roleConfig[r].label}</option>
          ))}
        </select>

        <button
          onClick={() => toast.success('Log exportado (simulado)')}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white"
          style={{ background: 'rgba(59,130,246,0.2)', border: '1px solid rgba(59,130,246,0.3)' }}
        >
          <Download size={14} /> Exportar Log
        </button>
      </div>

      {/* Audit log table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-white font-semibold">Registo de Auditoria</h3>
          <p className="text-slate-400 text-xs mt-0.5">{filtered.length} eventos</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['Utilizador', 'Perfil', 'Acção', 'Módulo', 'Detalhes', 'IP', 'Data/Hora'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log, i) => {
                const rc = roleConfig[log.role]
                const mc = moduleColors[log.module] ?? 'text-slate-300'
                return (
                  <tr key={log.id} className="hover:bg-white/5 transition-colors" style={{ borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                          style={{ background: 'linear-gradient(135deg,#3B82F6,#1D4ED8)' }}>
                          {log.userName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <span className="text-white text-xs font-medium whitespace-nowrap">{log.userName.split(' ').slice(0, 2).join(' ')}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold ${rc.text}`}>{rc.label}</span>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        {actionIcons[log.action] ?? null}
                        <span className="text-white text-xs font-mono">{log.action}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold ${mc}`}>{log.module}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-400 text-xs max-w-xs truncate">{log.details}</td>
                    <td className="px-5 py-3 text-slate-500 text-xs font-mono">{log.ipAddress}</td>
                    <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">
                      {new Date(log.timestamp).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
