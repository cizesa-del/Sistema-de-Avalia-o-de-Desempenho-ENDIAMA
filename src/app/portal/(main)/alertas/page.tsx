'use client'

import React, { useState } from 'react'
import { Bell, Filter, CheckCircle2, AlertTriangle, Clock, Search } from 'lucide-react'
import { alerts as initialAlerts } from '@/data/miningData'
import type { Alert, AlertSeverity, AlertStatus, AlertType } from '@/lib/portal-types'
import clsx from 'clsx'

const severityConfig: Record<AlertSeverity, { label: string; bg: string; text: string; dot: string }> = {
  critical: { label: 'Crítico',  bg: 'rgba(239,68,68,0.12)',   text: 'text-red-300',    dot: 'bg-red-500' },
  high:     { label: 'Alto',     bg: 'rgba(249,115,22,0.12)',  text: 'text-orange-300', dot: 'bg-orange-500' },
  medium:   { label: 'Médio',    bg: 'rgba(245,158,11,0.12)',  text: 'text-amber-300',  dot: 'bg-amber-500' },
  low:      { label: 'Baixo',    bg: 'rgba(100,116,139,0.12)', text: 'text-slate-300',  dot: 'bg-slate-400' },
}

const typeLabels: Record<AlertType, string> = {
  production: 'Produção',
  logistics:  'Logística',
  cost:       'Custo',
  equipment:  'Equipamento',
  safety:     'Segurança',
}

const statusConfig: Record<AlertStatus, { label: string; icon: React.ReactNode; text: string }> = {
  open:         { label: 'Aberto',       icon: <AlertTriangle size={13} />, text: 'text-red-400' },
  acknowledged: { label: 'Reconhecido',  icon: <Clock size={13} />,         text: 'text-amber-400' },
  resolved:     { label: 'Resolvido',    icon: <CheckCircle2 size={13} />,  text: 'text-emerald-400' },
}

export default function AlertasPage() {
  const [alerts, setAlerts] = useState<Alert[]>(initialAlerts)
  const [search, setSearch]             = useState('')
  const [filterSeverity, setFilterSev]  = useState<AlertSeverity | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<AlertStatus | 'all'>('all')
  const [filterType, setFilterType]     = useState<AlertType | 'all'>('all')

  const filtered = alerts.filter(a => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.mineName.toLowerCase().includes(search.toLowerCase())
    const matchSev    = filterSeverity === 'all' || a.severity === filterSeverity
    const matchStatus = filterStatus === 'all' || a.status === filterStatus
    const matchType   = filterType === 'all' || a.type === filterType
    return matchSearch && matchSev && matchStatus && matchType
  })

  const acknowledge = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'acknowledged' } : a))
  }
  const resolve = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: 'resolved', resolvedAt: new Date().toISOString() } : a))
  }

  const counts = {
    open:         alerts.filter(a => a.status === 'open').length,
    acknowledged: alerts.filter(a => a.status === 'acknowledged').length,
    critical:     alerts.filter(a => a.severity === 'critical').length,
    resolved:     alerts.filter(a => a.status === 'resolved').length,
  }

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Alertas Abertos',     value: counts.open,         bg: 'rgba(239,68,68,0.1)',    border: 'rgba(239,68,68,0.2)',   text: 'text-red-400' },
          { label: 'Críticos',            value: counts.critical,     bg: 'rgba(239,68,68,0.05)',   border: 'rgba(239,68,68,0.15)',  text: 'text-red-300' },
          { label: 'Em Análise',          value: counts.acknowledged, bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.2)',  text: 'text-amber-400' },
          { label: 'Resolvidos (total)',   value: counts.resolved,    bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)',  text: 'text-emerald-400' },
        ].map(c => (
          <div key={c.label} className="rounded-2xl p-4 flex items-center gap-4" style={{ background: c.bg, border: `1px solid ${c.border}` }}>
            <Bell size={20} className={c.text} />
            <div>
              <p className={`text-3xl font-bold ${c.text}`}>{c.value}</p>
              <p className="text-slate-400 text-xs">{c.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div
        className="flex flex-wrap gap-3 p-4 rounded-2xl"
        style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
      >
        <div className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Search size={14} className="text-slate-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Pesquisar…" className="bg-transparent text-white text-sm placeholder-slate-600 outline-none flex-1" />
        </div>

        <select
          value={filterSeverity}
          onChange={e => setFilterSev(e.target.value as AlertSeverity | 'all')}
          className="px-3 py-2 rounded-xl text-sm text-white outline-none"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <option value="all">Gravidade: Todas</option>
          <option value="critical">Crítico</option>
          <option value="high">Alto</option>
          <option value="medium">Médio</option>
          <option value="low">Baixo</option>
        </select>

        <select
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value as AlertStatus | 'all')}
          className="px-3 py-2 rounded-xl text-sm text-white outline-none"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <option value="all">Estado: Todos</option>
          <option value="open">Aberto</option>
          <option value="acknowledged">Em análise</option>
          <option value="resolved">Resolvido</option>
        </select>

        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value as AlertType | 'all')}
          className="px-3 py-2 rounded-xl text-sm text-white outline-none"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <option value="all">Tipo: Todos</option>
          {(Object.keys(typeLabels) as AlertType[]).map(t => (
            <option key={t} value={t}>{typeLabels[t]}</option>
          ))}
        </select>
      </div>

      {/* Alerts list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-48 text-slate-500 rounded-2xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Bell size={32} className="mb-2 opacity-30" />
            <p>Nenhum alerta encontrado</p>
          </div>
        ) : filtered.map(alert => {
          const sv = severityConfig[alert.severity]
          const st = statusConfig[alert.status]
          return (
            <div
              key={alert.id}
              className="rounded-2xl p-5"
              style={{ background: '#0D1F3C', border: `1px solid ${alert.status === 'open' ? sv.bg : 'rgba(255,255,255,0.06)'}` }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                {/* Left: info */}
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className={`w-3 h-3 rounded-full ${sv.dot} mt-1.5 shrink-0 ${alert.status === 'open' ? 'animate-pulse' : ''}`} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="text-white font-semibold text-sm">{alert.title}</h4>
                      <span className={`text-xs px-2 py-0.5 rounded-lg font-semibold ${sv.text}`} style={{ background: sv.bg }}>{sv.label}</span>
                      <span className="text-xs px-2 py-0.5 rounded-lg text-slate-300" style={{ background: 'rgba(255,255,255,0.08)' }}>{typeLabels[alert.type]}</span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">{alert.description}</p>
                    <div className="flex flex-wrap gap-3 mt-2 text-xs text-slate-500">
                      <span>🏔 {alert.mineName}</span>
                      <span>📅 {new Date(alert.timestamp).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                      {alert.assignedTo && <span>👤 {alert.assignedTo}</span>}
                      {alert.resolvedAt && <span>✅ Resolvido: {new Date(alert.resolvedAt).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</span>}
                    </div>
                  </div>
                </div>

                {/* Right: status + actions */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className={`flex items-center gap-1.5 text-xs font-semibold ${st.text}`}>
                    {st.icon} {st.label}
                  </div>
                  {alert.status === 'open' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => acknowledge(alert.id)}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg text-amber-400 hover:text-white transition-colors"
                        style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.25)' }}
                      >
                        Reconhecer
                      </button>
                    </div>
                  )}
                  {alert.status === 'acknowledged' && (
                    <button
                      onClick={() => resolve(alert.id)}
                      className="px-3 py-1.5 text-xs font-semibold rounded-lg text-emerald-400 hover:text-white transition-colors"
                      style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.25)' }}
                    >
                      Resolver
                    </button>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
