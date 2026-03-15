'use client'

import React, { useState } from 'react'
import { Users, Search, Plus, Edit2, Trash2, ShieldCheck } from 'lucide-react'
import { portalUsers as initialUsers } from '@/data/miningData'
import type { PortalUser, PortalUserRole } from '@/lib/portal-types'
import { usePortalAuth } from '@/contexts/PortalAuthContext'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const roleConfig: Record<PortalUserRole, { label: string; bg: string; text: string }> = {
  admin:      { label: 'Administrador', bg: 'rgba(239,68,68,0.12)',   text: 'text-red-400' },
  gestor:     { label: 'Gestor',        bg: 'rgba(59,130,246,0.12)',  text: 'text-blue-400' },
  analista:   { label: 'Analista',      bg: 'rgba(168,85,247,0.12)', text: 'text-purple-400' },
  utilizador: { label: 'Utilizador',    bg: 'rgba(100,116,139,0.12)', text: 'text-slate-300' },
}

const permissionsMap: Record<PortalUserRole, string[]> = {
  admin:      ['Dashboard', 'Operações', 'Minas', 'Alertas', 'Relatórios', 'Utilizadores', 'Auditoria', 'SAP', 'Config.'],
  gestor:     ['Dashboard', 'Operações', 'Minas', 'Alertas', 'Relatórios'],
  analista:   ['Dashboard', 'Operações', 'Minas', 'Alertas', 'Relatórios'],
  utilizador: ['Dashboard', 'Operações', 'Minas'],
}

export default function UtilizadoresPage() {
  const { user: currentUser } = usePortalAuth()
  const [users, setUsers]   = useState<PortalUser[]>(initialUsers)
  const [search, setSearch] = useState('')
  const [filterRole, setFilterRole] = useState<PortalUserRole | 'all'>('all')

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase())
    const matchRole   = filterRole === 'all' || u.role === filterRole
    return matchSearch && matchRole
  })

  const toggleActive = (id: string) => {
    if (id === currentUser?.id) { toast.error('Não pode desactivar a sua própria conta.'); return }
    setUsers(prev => prev.map(u => u.id === id ? { ...u, active: !u.active } : u))
    toast.success('Estado do utilizador actualizado.')
  }

  const canManage = currentUser?.role === 'admin'

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(['admin', 'gestor', 'analista', 'utilizador'] as PortalUserRole[]).map(role => {
          const rc = roleConfig[role]
          const count = users.filter(u => u.role === role).length
          return (
            <div key={role} className="rounded-2xl p-4 flex items-center gap-3" style={{ background: '#0D1F3C', border: `1px solid ${rc.bg}` }}>
              <ShieldCheck size={20} className={rc.text} />
              <div>
                <p className={`text-2xl font-bold ${rc.text}`}>{count}</p>
                <p className="text-slate-400 text-xs">{rc.label}{count !== 1 ? 'es' : ''}</p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2.5 rounded-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={15} className="text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar utilizador…" className="bg-transparent text-white text-sm placeholder-slate-600 outline-none flex-1" />
        </div>

        <div className="flex gap-1 p-1 rounded-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}>
          {(['all', 'admin', 'gestor', 'analista', 'utilizador'] as const).map(r => (
            <button key={r} onClick={() => setFilterRole(r)}
              className={clsx('px-3 py-1.5 rounded-lg text-xs font-semibold transition-all', filterRole === r ? 'text-white' : 'text-slate-400 hover:text-white')}
              style={filterRole === r ? { background: 'rgba(245,158,11,0.2)', color: '#F59E0B' } : {}}>
              {r === 'all' ? 'Todos' : roleConfig[r].label}
            </button>
          ))}
        </div>

        {canManage && (
          <button
            onClick={() => toast('Formulário de novo utilizador — em desenvolvimento')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}
          >
            <Plus size={16} /> Novo Utilizador
          </button>
        )}
      </div>

      {/* Users table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="px-5 py-4 flex justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h3 className="text-white font-semibold">Utilizadores do Portal</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filtered.length} utilizadores</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['Utilizador', 'Email', 'Perfil', 'Departamento', 'Permissões', 'Último Acesso', 'Estado', ...(canManage ? ['Ações'] : [])].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u, i) => {
                const rc = roleConfig[u.role]
                const perms = permissionsMap[u.role]
                return (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors" style={{ borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shrink-0"
                          style={{ background: 'linear-gradient(135deg,#3B82F6,#1D4ED8)' }}>
                          {u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-white text-xs font-semibold">{u.name}</p>
                          {u.id === currentUser?.id && <p className="text-amber-400 text-xs">(você)</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-400 text-xs">{u.email}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${rc.text}`} style={{ background: rc.bg }}>{rc.label}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-300 text-xs">{u.department}</td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {perms.slice(0, 3).map(p => (
                          <span key={p} className="text-xs px-1.5 py-0.5 rounded text-slate-400" style={{ background: 'rgba(255,255,255,0.06)' }}>{p}</span>
                        ))}
                        {perms.length > 3 && <span className="text-xs text-slate-500">+{perms.length - 3}</span>}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">
                      {new Date(u.lastLogin).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => canManage && toggleActive(u.id)}
                        disabled={!canManage}
                        className={clsx(
                          'text-xs px-2.5 py-1 rounded-lg font-semibold transition-colors',
                          u.active ? 'text-emerald-400 hover:bg-emerald-500/10' : 'text-red-400 hover:bg-red-500/10'
                        )}
                        style={{ background: u.active ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)' }}
                      >
                        {u.active ? 'Activo' : 'Inactivo'}
                      </button>
                    </td>
                    {canManage && (
                      <td className="px-5 py-3">
                        <div className="flex gap-1.5">
                          <button onClick={() => toast('Editar utilizador — em desenvolvimento')} className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors">
                            <Edit2 size={13} />
                          </button>
                          <button onClick={() => { if (u.id !== currentUser?.id) toast.success('Utilizador removido (simulado)') }} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    )}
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
