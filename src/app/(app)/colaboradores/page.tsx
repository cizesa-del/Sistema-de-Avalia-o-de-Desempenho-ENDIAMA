'use client'

import React, { useState } from 'react'
import { Users, Plus, Search, Filter, Edit, Eye, Mail, Building2, UserCheck, UserX } from 'lucide-react'
import Header from '@/components/Header'
import Badge from '@/components/ui/Badge'
import { mockUsers, mockDepartments } from '@/data/mockData'
import { User, UserRole } from '@/lib/types'
import { useAuth } from '@/contexts/AuthContext'
import clsx from 'clsx'

const roleLabels: Record<UserRole, string> = {
  admin: 'Administrador',
  rh: 'RH',
  gestor: 'Gestor',
  colaborador: 'Colaborador',
}

const roleColors: Record<UserRole, 'success' | 'info' | 'warning' | 'neutral'> = {
  admin: 'success',
  rh: 'info',
  gestor: 'warning',
  colaborador: 'neutral',
}

export default function ColaboradoresPage() {
  const { user: currentUser } = useAuth()
  const [search, setSearch] = useState('')
  const [deptFilter, setDeptFilter] = useState('')
  const [roleFilter, setRoleFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [showModal, setShowModal] = useState(false)

  const filtered = mockUsers.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.position.toLowerCase().includes(search.toLowerCase())
    const matchDept = !deptFilter || u.department === deptFilter
    const matchRole = !roleFilter || u.role === roleFilter
    const matchStatus = !statusFilter || u.status === statusFilter
    return matchSearch && matchDept && matchRole && matchStatus
  })

  const stats = {
    total: mockUsers.length,
    ativos: mockUsers.filter(u => u.status === 'ativo').length,
    inativos: mockUsers.filter(u => u.status === 'inativo').length,
  }

  return (
    <div className="animate-fade-in">
      <Header title="Gestão de Colaboradores" subtitle="Gerir todos os colaboradores da organização" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total', value: stats.total, icon: Users, color: 'text-endiama-green bg-green-50' },
            { label: 'Activos', value: stats.ativos, icon: UserCheck, color: 'text-green-600 bg-green-50' },
            { label: 'Inactivos', value: stats.inativos, icon: UserX, color: 'text-red-600 bg-red-50' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={clsx('p-3 rounded-xl', color)}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filters + add */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 flex-1 min-w-48">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Pesquisar colaborador..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="bg-transparent text-sm outline-none w-full"
              />
            </div>
            <select
              value={deptFilter}
              onChange={e => setDeptFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-endiama-green"
            >
              <option value="">Todos os departamentos</option>
              {mockDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
            <select
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-endiama-green"
            >
              <option value="">Todos os perfis</option>
              {Object.entries(roleLabels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="text-sm border border-gray-200 rounded-xl px-3 py-2 outline-none focus:border-endiama-green"
            >
              <option value="">Todos os estados</option>
              <option value="ativo">Activo</option>
              <option value="inativo">Inactivo</option>
            </select>
            {(currentUser?.role === 'admin' || currentUser?.role === 'rh') && (
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium transition-all"
                style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}>
                <Plus size={16} />
                Novo Colaborador
              </button>
            )}
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900">
              Colaboradores ({filtered.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  <th className="px-5 py-3 text-left">Colaborador</th>
                  <th className="px-5 py-3 text-left">Departamento</th>
                  <th className="px-5 py-3 text-left">Cargo</th>
                  <th className="px-5 py-3 text-left">Perfil</th>
                  <th className="px-5 py-3 text-left">Gestor</th>
                  <th className="px-5 py-3 text-left">Estado</th>
                  <th className="px-5 py-3 text-left">Acções</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-endiama-green flex items-center justify-center shrink-0">
                          <span className="text-white font-bold text-xs">
                            {u.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{u.name}</p>
                          <p className="text-xs text-gray-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-700">
                        <Building2 size={13} className="text-gray-400" />
                        {u.department}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-700">{u.position}</td>
                    <td className="px-5 py-4">
                      <Badge label={roleLabels[u.role]} variant={roleColors[u.role]} />
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-500">{u.managerName ?? '–'}</td>
                    <td className="px-5 py-4">
                      <Badge
                        label={u.status === 'ativo' ? 'Activo' : 'Inactivo'}
                        variant={u.status === 'ativo' ? 'success' : 'error'}
                      />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => { setSelectedUser(u); setShowModal(true) }}
                          className="p-1.5 text-gray-400 hover:text-endiama-green hover:bg-green-50 rounded-lg transition-colors"
                          title="Ver detalhes"
                        >
                          <Eye size={16} />
                        </button>
                        {(currentUser?.role === 'admin' || currentUser?.role === 'rh') && (
                          <button className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Editar">
                            <Edit size={16} />
                          </button>
                        )}
                        <a href={`mailto:${u.email}`} className="p-1.5 text-gray-400 hover:text-endiama-green hover:bg-green-50 rounded-lg transition-colors" title="Enviar email">
                          <Mail size={16} />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Users size={40} className="mx-auto mb-2 opacity-30" />
                <p className="font-medium">Nenhum colaborador encontrado</p>
                <p className="text-sm">Ajuste os filtros de pesquisa</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail modal */}
      {showModal && selectedUser && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
            <div className="p-6 border-b flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-endiama-green flex items-center justify-center">
                <span className="text-white font-bold text-xl">
                  {selectedUser.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{selectedUser.name}</h2>
                <p className="text-gray-500">{selectedUser.position}</p>
                <Badge label={roleLabels[selectedUser.role]} variant={roleColors[selectedUser.role]} />
              </div>
              <button onClick={() => setShowModal(false)} className="ml-auto p-2 hover:bg-gray-100 rounded-xl text-gray-500">
                ✕
              </button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {[
                { label: 'Email', value: selectedUser.email },
                { label: 'Departamento', value: selectedUser.department },
                { label: 'Cargo', value: selectedUser.position },
                { label: 'Gestor Directo', value: selectedUser.managerName ?? 'N/D' },
                { label: 'Estado', value: selectedUser.status === 'ativo' ? 'Activo' : 'Inactivo' },
                { label: 'Data de Admissão', value: new Date(selectedUser.joinDate).toLocaleDateString('pt-AO') },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
                  <p className="text-sm font-medium text-gray-900 mt-0.5">{value}</p>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={() => setShowModal(false)}
                className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
