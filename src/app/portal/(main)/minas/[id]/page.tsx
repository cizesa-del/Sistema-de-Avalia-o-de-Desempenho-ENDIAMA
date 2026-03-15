'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Gem, Users, MapPin, Calendar, Zap, DollarSign, TrendingUp } from 'lucide-react'
import { mines, productionRecords, equipment, inventories, alerts } from '@/data/miningData'
import dynamic from 'next/dynamic'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const statusConfig = {
  active:      { label: 'Activa',     bg: 'rgba(16,185,129,0.12)',  text: 'text-emerald-400', dot: 'bg-emerald-400' },
  maintenance: { label: 'Manutenção', bg: 'rgba(245,158,11,0.12)',  text: 'text-amber-400',   dot: 'bg-amber-400' },
  suspended:   { label: 'Suspensa',   bg: 'rgba(239,68,68,0.12)',   text: 'text-red-400',     dot: 'bg-red-400' },
}

const eqStatusConfig = {
  operational: { label: 'Operacional', text: 'text-emerald-400', bg: 'rgba(16,185,129,0.12)' },
  maintenance: { label: 'Manutenção',  text: 'text-amber-400',   bg: 'rgba(245,158,11,0.12)' },
  breakdown:   { label: 'Avaria',      text: 'text-red-400',     bg: 'rgba(239,68,68,0.12)' },
}

export default function MineDetailPage() {
  const { id } = useParams<{ id: string }>()
  const mine = mines.find(m => m.id === id)

  if (!mine) return (
    <div className="flex flex-col items-center justify-center h-64 text-slate-400">
      <p className="text-xl font-bold text-white mb-2">Mina não encontrada</p>
      <Link href="/portal/operacoes" className="text-amber-400 hover:underline flex items-center gap-1">
        <ArrowLeft size={14} /> Voltar às operações
      </Link>
    </div>
  )

  const mineRecords = productionRecords.filter(r => r.mineId === id).sort((a, b) => a.date.localeCompare(b.date))
  const mineEquipment = equipment.filter(e => e.mineId === id)
  const mineAlerts = alerts.filter(a => a.mineId === id && a.status !== 'resolved')
  const inv = inventories.find(i => i.mineId === id)
  const today = mineRecords.find(r => r.date === '2026-03-15')
  const s = statusConfig[mine.status]
  const prodPct = today ? Math.round((today.carats / mine.capacityPerDay) * 100) : 0

  const chartData = mineRecords.slice(-14).map(r => ({
    date: format(parseISO(r.date), 'dd/MM', { locale: ptBR }),
    carats: r.carats,
    revenue: r.revenueUSD,
  }))

  return (
    <div className="space-y-6">
      {/* Back + Title */}
      <div className="flex items-center gap-4">
        <Link
          href="/portal/operacoes"
          className="flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
        >
          <ArrowLeft size={16} /> Operações
        </Link>
        <span className="text-slate-600">/</span>
        <span className="text-white font-semibold">{mine.name}</span>
      </div>

      {/* Mine header */}
      <div className="rounded-2xl p-6" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-amber-400 text-xl"
              style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}>
              {mine.code}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">{mine.name}</h1>
              <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-400">
                <span className="flex items-center gap-1"><MapPin size={13} /> {mine.province}</span>
                <span className="flex items-center gap-1"><Gem size={13} /> {mine.type}</span>
                <span className="flex items-center gap-1"><Calendar size={13} /> Desde {mine.operationalSince}</span>
                <span className="flex items-center gap-1"><Users size={13} /> {mine.workforce.toLocaleString('pt-PT')} colaboradores</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold" style={{ background: s.bg }}>
            <span className={`w-2 h-2 rounded-full ${s.dot} animate-pulse`} />
            <span className={s.text}>{s.label}</span>
          </div>
        </div>

        {/* KPIs row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          {[
            { icon: Gem,        label: 'Produção Hoje', value: `${(today?.carats ?? 0).toLocaleString('pt-PT')} ct`, sub: `${prodPct}% da capacidade` },
            { icon: DollarSign, label: 'Receita Hoje',  value: `$${((today?.revenueUSD ?? 0) / 1_000_000).toFixed(2)}M`, sub: `OPEX: $${((today?.opexUSD ?? 0) / 1_000_000).toFixed(2)}M` },
            { icon: TrendingUp, label: 'Qualidade Gem', value: `${today?.gemPct ?? 0}%`, sub: 'Diamantes gem-quality' },
            { icon: Zap,        label: 'Util. Equip.',  value: `${today?.equipmentUtilPct ?? 0}%`, sub: `${mineEquipment.length} equipamentos` },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Icon size={14} className="text-amber-400" />
                <span className="text-slate-400 text-xs">{label}</span>
              </div>
              <p className="text-white font-bold text-lg leading-none">{value}</p>
              <p className="text-slate-500 text-xs mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Production trend + Equipment */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* 14-day production chart */}
        <div className="rounded-2xl p-5" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-white font-semibold mb-1">Produção – Últimos 14 dias</h3>
          <p className="text-slate-400 text-xs mb-4">Quilates extraídos por dia</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id={`grad-${mine.code}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} width={38} />
                <Tooltip
                  contentStyle={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '12px' }}
                  labelStyle={{ color: '#94A3B8' }}
                  itemStyle={{ color: '#F59E0B' }}
                  formatter={(v: number) => [`${v.toLocaleString('pt-PT')} ct`, 'Quilates']}
                />
                <Area type="monotone" dataKey="carats" stroke="#F59E0B" strokeWidth={2} fill={`url(#grad-${mine.code})`} dot={false} activeDot={{ r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Equipment list */}
        <div className="rounded-2xl p-5" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-white font-semibold mb-1">Equipamentos</h3>
          <p className="text-slate-400 text-xs mb-4">{mineEquipment.length} equipamentos registados</p>
          <div className="space-y-2.5">
            {mineEquipment.map(eq => {
              const sc = eqStatusConfig[eq.status]
              return (
                <div key={eq.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-semibold truncate">{eq.name}</p>
                    <p className="text-slate-500 text-xs">{eq.type} · {eq.hoursOperated.toLocaleString('pt-PT')}h</p>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-1.5 w-16 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                      <div className="h-full rounded-full" style={{ width: `${eq.utilizationPct}%`, background: eq.utilizationPct >= 80 ? '#10B981' : eq.utilizationPct >= 60 ? '#F59E0B' : '#EF4444' }} />
                    </div>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${sc.text}`} style={{ background: sc.bg }}>{sc.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Inventory + Alerts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {inv && (
          <div className="rounded-2xl p-5" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="text-white font-semibold mb-4">Inventário</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Brutos', value: inv.roughCarats, color: '#F59E0B' },
                { label: 'Processados', value: inv.processedCarats, color: '#3B82F6' },
                { label: 'Rejeitados', value: inv.rejectedCarats, color: '#EF4444' },
                { label: 'Valor Est.', value: `$${(inv.estimatedValueUSD / 1_000_000).toFixed(1)}M`, color: '#10B981', isText: true },
              ].map(item => (
                <div key={item.label} className="p-4 rounded-xl text-center" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-2xl font-bold" style={{ color: item.color }}>
                    {item.isText ? item.value : (item.value as number).toLocaleString('pt-PT')}
                  </p>
                  <p className="text-slate-400 text-xs mt-1">{item.label} {!item.isText && 'ct'}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-2xl p-5" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
          <h3 className="text-white font-semibold mb-4">Alertas Activos</h3>
          {mineAlerts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-32 text-slate-500">
              <p className="text-sm">Sem alertas activos</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {mineAlerts.map(alert => (
                <div key={alert.id} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-white text-xs font-semibold leading-snug">{alert.title}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-lg font-semibold whitespace-nowrap ${
                      alert.severity === 'critical' ? 'bg-red-500/20 text-red-300' :
                      alert.severity === 'high' ? 'bg-orange-500/20 text-orange-300' : 'bg-amber-500/20 text-amber-300'
                    }`}>{alert.severity}</span>
                  </div>
                  <p className="text-slate-400 text-xs mt-1">{alert.description.slice(0, 80)}…</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
