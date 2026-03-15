'use client'

import React, { useState } from 'react'
import { Activity, Zap, Truck, Package, ChevronRight, Search, Filter } from 'lucide-react'
import { mines, equipment, productionRecords, inventories } from '@/data/miningData'
import type { MineStatus } from '@/lib/portal-types'
import Link from 'next/link'
import clsx from 'clsx'

const statusConfig: Record<MineStatus, { label: string; dot: string; bg: string; text: string }> = {
  active:      { label: 'Activa',     dot: 'bg-emerald-400', bg: 'rgba(16,185,129,0.12)',  text: 'text-emerald-400' },
  maintenance: { label: 'Manutenção', dot: 'bg-amber-400',   bg: 'rgba(245,158,11,0.12)',  text: 'text-amber-400' },
  suspended:   { label: 'Suspensa',   dot: 'bg-red-400',     bg: 'rgba(239,68,68,0.12)',   text: 'text-red-400' },
}

const eqStatusConfig = {
  operational: { label: 'Operacional', bg: 'rgba(16,185,129,0.12)', text: 'text-emerald-400' },
  maintenance: { label: 'Manutenção',  bg: 'rgba(245,158,11,0.12)', text: 'text-amber-400' },
  breakdown:   { label: 'Avaria',      bg: 'rgba(239,68,68,0.12)',  text: 'text-red-400' },
}

function MetricBadge({ value, label, color = 'amber' }: { value: string; label: string; color?: string }) {
  return (
    <div className="text-center">
      <p className={`font-bold text-base text-${color}-400`}>{value}</p>
      <p className="text-slate-500 text-xs">{label}</p>
    </div>
  )
}

export default function OperacoesPage() {
  const [search, setSearch]   = useState('')
  const [filter, setFilter]   = useState<'all' | MineStatus>('all')
  const [view, setView]       = useState<'minas' | 'equipamentos'>('minas')

  const today = '2026-03-15'

  const filteredMines = mines.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.province.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'all' || m.status === filter
    return matchSearch && matchFilter
  })

  const filteredEquip = equipment.filter(eq => {
    const mine = mines.find(m => m.id === eq.mineId)
    return eq.name.toLowerCase().includes(search.toLowerCase()) || mine?.name.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div
          className="flex items-center gap-2 flex-1 min-w-48 px-3 py-2.5 rounded-xl"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <Search size={15} className="text-slate-500 shrink-0" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={view === 'minas' ? 'Pesquisar mina ou província…' : 'Pesquisar equipamento…'}
            className="flex-1 bg-transparent text-white text-sm placeholder-slate-600 outline-none"
          />
        </div>

        {view === 'minas' && (
          <div className="flex gap-1.5 p-1 rounded-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}>
            {(['all', 'active', 'maintenance', 'suspended'] as const).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={clsx(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize',
                  filter === f ? 'text-white' : 'text-slate-400 hover:text-white'
                )}
                style={filter === f ? { background: 'rgba(245,158,11,0.2)', color: '#F59E0B' } : {}}
              >
                {f === 'all' ? 'Todas' : statusConfig[f as MineStatus].label}
              </button>
            ))}
          </div>
        )}

        <div className="flex p-1 rounded-xl gap-1" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}>
          {(['minas', 'equipamentos'] as const).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={clsx(
                'px-4 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize',
                view === v ? 'text-white' : 'text-slate-400 hover:text-white'
              )}
              style={view === v ? { background: 'rgba(245,158,11,0.2)', color: '#F59E0B' } : {}}
            >
              {v === 'minas' ? 'Minas' : 'Equipamentos'}
            </button>
          ))}
        </div>
      </div>

      {view === 'minas' ? (
        /* ── Mines Grid ── */
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredMines.map(mine => {
            const rec = productionRecords.find(r => r.date === today && r.mineId === mine.id)
            const inv = inventories.find(i => i.mineId === mine.id)
            const s   = statusConfig[mine.status]
            const prodPct = rec ? Math.round((rec.carats / mine.capacityPerDay) * 100) : 0

            return (
              <div
                key={mine.id}
                className="rounded-2xl p-5 flex flex-col gap-4"
                style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-amber-400 text-sm shrink-0"
                      style={{ background: 'rgba(245,158,11,0.12)' }}>
                      {mine.code}
                    </div>
                    <div>
                      <p className="text-white font-bold text-base leading-none">{mine.name}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{mine.province} · {mine.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold" style={{ background: s.bg }}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot} animate-pulse`} />
                    <span className={s.text}>{s.label}</span>
                  </div>
                </div>

                {/* Production bar */}
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Produção hoje</span>
                    <span className="text-white font-semibold">{(rec?.carats ?? 0).toLocaleString('pt-PT')} ct · {prodPct}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${prodPct}%`,
                        background: prodPct >= 85 ? 'linear-gradient(90deg,#10B981,#059669)' : prodPct >= 60 ? 'linear-gradient(90deg,#F59E0B,#D97706)' : 'linear-gradient(90deg,#EF4444,#DC2626)'
                      }}
                    />
                  </div>
                  <p className="text-slate-500 text-xs mt-1">Capacidade: {mine.capacityPerDay.toLocaleString('pt-PT')} ct/dia</p>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <MetricBadge value={`${rec?.equipmentUtilPct ?? 0}%`}     label="Util. Equip." />
                  <MetricBadge value={`${rec?.gemPct ?? 0}%`}               label="Qualidade gem" color="emerald" />
                  <MetricBadge value={`$${((rec?.revenueUSD ?? 0) / 1_000_000).toFixed(1)}M`} label="Receita" color="blue" />
                </div>

                {/* Inventory + action */}
                <div className="flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400">Inventário: </span>
                    <span className="text-white font-medium">{((inv?.roughCarats ?? 0) + (inv?.processedCarats ?? 0)).toLocaleString('pt-PT')} ct</span>
                    <span className="text-slate-500"> · ${((inv?.estimatedValueUSD ?? 0) / 1_000_000).toFixed(1)}M</span>
                  </div>
                  <Link
                    href={`/portal/minas/${mine.id}`}
                    className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 font-medium transition-colors"
                  >
                    Detalhes <ChevronRight size={12} />
                  </Link>
                </div>

                {/* Info row */}
                <div className="grid grid-cols-2 gap-3 text-xs" style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '12px' }}>
                  <div><span className="text-slate-500">Gestor: </span><span className="text-slate-300">{mine.manager.split(' ').slice(0, 2).join(' ')}</span></div>
                  <div><span className="text-slate-500">Pessoal: </span><span className="text-slate-300">{mine.workforce.toLocaleString('pt-PT')}</span></div>
                  <div><span className="text-slate-500">Área: </span><span className="text-slate-300">{mine.areaHa.toLocaleString('pt-PT')} ha</span></div>
                  <div><span className="text-slate-500">Desde: </span><span className="text-slate-300">{mine.operationalSince.slice(0, 4)}</span></div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* ── Equipment Table ── */
        <div className="rounded-2xl overflow-hidden" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="px-5 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold">Equipamentos Mineiros</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filteredEquip.length} equipamentos · actualizado agora</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  {['Equipamento', 'Tipo', 'Mina', 'Estado', 'Utilização', 'Última Manut.', 'Próx. Manut.', 'Horas'].map(h => (
                    <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredEquip.map((eq, i) => {
                  const mine = mines.find(m => m.id === eq.mineId)
                  const sc = eqStatusConfig[eq.status]
                  return (
                    <tr
                      key={eq.id}
                      className="hover:bg-white/5 transition-colors"
                      style={{ borderBottom: i < filteredEquip.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
                    >
                      <td className="px-5 py-3">
                        <p className="text-white font-medium text-xs">{eq.name}</p>
                        <p className="text-slate-500 text-xs">{eq.model}</p>
                      </td>
                      <td className="px-5 py-3 text-slate-300 text-xs whitespace-nowrap">{eq.type}</td>
                      <td className="px-5 py-3">
                        <span className="text-xs font-semibold text-amber-400 px-2 py-1 rounded-lg" style={{ background: 'rgba(245,158,11,0.12)' }}>
                          {mine?.code}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <span className={`text-xs font-semibold px-2 py-1 rounded-lg ${sc.text}`} style={{ background: sc.bg }}>
                          {sc.label}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-20 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                            <div className="h-full rounded-full" style={{ width: `${eq.utilizationPct}%`, background: eq.utilizationPct >= 80 ? '#10B981' : eq.utilizationPct >= 60 ? '#F59E0B' : '#EF4444' }} />
                          </div>
                          <span className="text-white text-xs font-medium">{eq.utilizationPct}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">{eq.lastMaintenance}</td>
                      <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">{eq.nextMaintenance}</td>
                      <td className="px-5 py-3 text-slate-300 text-xs">{eq.hoursOperated.toLocaleString('pt-PT')}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
