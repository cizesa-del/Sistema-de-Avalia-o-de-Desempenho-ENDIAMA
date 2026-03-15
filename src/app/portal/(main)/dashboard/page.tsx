'use client'

import React, { Suspense } from 'react'
import dynamic from 'next/dynamic'
import {
  Gem, DollarSign, TrendingUp, Zap, Mountain, Bell,
  AlertTriangle, CheckCircle2, Clock, ArrowUpRight, ArrowDownRight
} from 'lucide-react'
import KPICard from '@/components/portal/KPICard'
import { mines, alerts, inventories, getPortalKPIs } from '@/data/miningData'
import type { MineStatus, AlertSeverity } from '@/lib/portal-types'
import clsx from 'clsx'

// Lazy-load heavy chart components
const ProductionChart    = dynamic(() => import('@/components/charts/ProductionChart'), { ssr: false, loading: () => <ChartSkeleton /> })
const CostRevenueChart   = dynamic(() => import('@/components/charts/CostRevenueChart'), { ssr: false, loading: () => <ChartSkeleton /> })
const MineComparisonChart = dynamic(() => import('@/components/charts/MineComparisonChart'), { ssr: false, loading: () => <ChartSkeleton /> })
const EquipmentStatusChart = dynamic(() => import('@/components/charts/EquipmentStatusChart'), { ssr: false, loading: () => <ChartSkeleton /> })

function ChartSkeleton() {
  return <div className="w-full h-full rounded-xl animate-pulse" style={{ background: 'rgba(255,255,255,0.04)' }} />
}

const statusStyles: Record<MineStatus, { bg: string; text: string; dot: string; label: string }> = {
  active:      { bg: 'rgba(16,185,129,0.12)', text: 'text-emerald-400', dot: 'bg-emerald-400', label: 'Activa' },
  maintenance: { bg: 'rgba(245,158,11,0.12)',  text: 'text-amber-400',   dot: 'bg-amber-400',   label: 'Manutenção' },
  suspended:   { bg: 'rgba(239,68,68,0.12)',   text: 'text-red-400',     dot: 'bg-red-400',     label: 'Suspensa' },
}

const severityColors: Record<AlertSeverity, string> = {
  critical: 'bg-red-500',
  high:     'bg-orange-500',
  medium:   'bg-amber-500',
  low:      'bg-slate-400',
}

const alertTypeBg: Record<string, string> = {
  critical: 'rgba(239,68,68,0.08)',
  high:     'rgba(249,115,22,0.08)',
  medium:   'rgba(245,158,11,0.08)',
  low:      'rgba(100,116,139,0.08)',
}

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return n.toLocaleString('pt-PT')
}

export default function DashboardPage() {
  const kpi = getPortalKPIs()
  const openAlerts = alerts.filter(a => a.status === 'open')
  const totalInventoryUSD = inventories.reduce((s, i) => s + i.estimatedValueUSD, 0)
  const totalInventoryCarats = inventories.reduce((s, i) => s + i.roughCarats + i.processedCarats, 0)

  return (
    <div className="space-y-6">
      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          label="Produção Hoje"
          value={fmt(kpi.caratsToday)}
          unit="ct"
          change={kpi.caratsDelta}
          trend={kpi.caratsDelta >= 0 ? 'up' : 'down'}
          status={kpi.caratsDelta >= -5 ? 'good' : 'warning'}
          icon={<Gem size={20} />}
          target="58 000 ct/dia"
          subtitle="Todas as minas"
        />
        <KPICard
          label="Receita Hoje"
          value={`$${fmt(kpi.revenueToday)}`}
          unit="USD"
          change={kpi.revenueDelta}
          trend={kpi.revenueDelta >= 0 ? 'up' : 'down'}
          status={kpi.revenueDelta >= -5 ? 'good' : 'warning'}
          icon={<DollarSign size={20} />}
          target="$9.5M/dia"
          subtitle="Todas as minas"
        />
        <KPICard
          label="Margem Operacional"
          value={`${kpi.margin}`}
          unit="%"
          change={kpi.margin - 55}
          trend={kpi.margin >= 55 ? 'up' : 'down'}
          status={kpi.margin >= 50 ? 'good' : kpi.margin >= 40 ? 'warning' : 'critical'}
          icon={<TrendingUp size={20} />}
          target="55% margem"
          subtitle={`OPEX: $${fmt(kpi.opexToday)}`}
        />
        <KPICard
          label="Util. Equipamentos"
          value={`${kpi.equipmentUtil}`}
          unit="%"
          change={kpi.equipmentUtil - 85}
          trend={kpi.equipmentUtil >= 85 ? 'up' : 'down'}
          status={kpi.equipmentUtil >= 80 ? 'good' : kpi.equipmentUtil >= 65 ? 'warning' : 'critical'}
          icon={<Zap size={20} />}
          target="85% utilização"
          subtitle="Média das minas activas"
        />
      </div>

      {/* ── Row 2: Production chart + Mine status ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Production Area Chart */}
        <div
          className="xl:col-span-2 rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-white font-semibold">Produção & Receita</h3>
              <p className="text-slate-400 text-xs">Últimos 30 dias · Todas as minas consolidadas</p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="flex items-center gap-1 text-amber-400"><span className="w-2 h-2 rounded-full bg-amber-400" /> Quilates</span>
              <span className="flex items-center gap-1 text-blue-400"><span className="w-2 h-2 rounded-full bg-blue-400" /> Receita</span>
            </div>
          </div>
          <div className="h-64">
            <ProductionChart />
          </div>
        </div>

        {/* Mine status cards */}
        <div
          className="rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Mountain size={16} className="text-amber-400" />
            <h3 className="text-white font-semibold">Estado das Minas</h3>
            <span className="ml-auto text-xs text-slate-400">{kpi.activeMines} activas</span>
          </div>
          <div className="space-y-2.5">
            {mines.map(mine => {
              const s = statusStyles[mine.status]
              return (
                <div
                  key={mine.id}
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-amber-400 shrink-0"
                    style={{ background: 'rgba(245,158,11,0.12)' }}>
                    {mine.code}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs font-semibold truncate">{mine.name}</p>
                    <p className="text-slate-500 text-xs">{mine.province}</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-medium" style={{ background: s.bg }}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.dot} animate-pulse`} />
                    <span className={s.text}>{s.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── Row 3: Cost/Revenue + Radar + Equipment ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div
          className="xl:col-span-1 rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="mb-4">
            <h3 className="text-white font-semibold">Receita vs OPEX</h3>
            <p className="text-slate-400 text-xs">Últimos 30 dias · USD</p>
          </div>
          <div className="h-52">
            <CostRevenueChart />
          </div>
        </div>

        <div
          className="xl:col-span-1 rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="mb-4">
            <h3 className="text-white font-semibold">Comparação de Minas</h3>
            <p className="text-slate-400 text-xs">Produção, utilização e qualidade</p>
          </div>
          <div className="h-52">
            <MineComparisonChart />
          </div>
        </div>

        <div
          className="xl:col-span-1 rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="mb-4">
            <h3 className="text-white font-semibold">Equipamentos</h3>
            <p className="text-slate-400 text-xs">Estado actual · 8 equipamentos</p>
          </div>
          <div className="h-52">
            <EquipmentStatusChart />
          </div>
        </div>
      </div>

      {/* ── Row 4: Alerts + Inventory ── */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {/* Alerts */}
        <div
          className="rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Bell size={16} className="text-amber-400" />
            <h3 className="text-white font-semibold">Alertas Activos</h3>
            <span className="ml-auto text-xs bg-red-500 text-white px-2 py-0.5 rounded-full font-bold">
              {openAlerts.length}
            </span>
          </div>
          <div className="space-y-2">
            {openAlerts.slice(0, 4).map(alert => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-xl"
                style={{ background: alertTypeBg[alert.severity], border: `1px solid rgba(255,255,255,0.05)` }}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${severityColors[alert.severity]} mt-1 shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-semibold leading-snug">{alert.title}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{alert.mineName} · {new Date(alert.timestamp).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <span className={clsx(
                  'text-xs px-2 py-0.5 rounded-lg font-medium capitalize shrink-0',
                  alert.severity === 'critical' ? 'bg-red-500/20 text-red-300' : 'bg-amber-500/20 text-amber-300'
                )}>
                  {alert.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Summary */}
        <div
          className="rounded-2xl p-5"
          style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Gem size={16} className="text-amber-400" />
            <h3 className="text-white font-semibold">Inventário Diamantes</h3>
            <span className="ml-auto text-xs text-slate-400">
              ${(totalInventoryUSD / 1_000_000).toFixed(1)}M estimado
            </span>
          </div>
          <div className="space-y-2">
            {inventories.map(inv => {
              const mine = mines.find(m => m.id === inv.mineId)
              const total = inv.roughCarats + inv.processedCarats
              const pct = totalInventoryCarats > 0 ? Math.round((total / totalInventoryCarats) * 100) : 0
              return (
                <div key={inv.mineId} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-amber-400 shrink-0"
                    style={{ background: 'rgba(245,158,11,0.12)' }}>
                    {mine?.code}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-white font-medium">{mine?.name}</span>
                      <span className="text-slate-400">{total.toLocaleString('pt-PT')} ct</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                      <div
                        className="h-full rounded-full transition-all"
                        style={{ width: `${pct}%`, background: 'linear-gradient(90deg,#F59E0B,#D97706)' }}
                      />
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-slate-500">${(inv.estimatedValueUSD / 1_000_000).toFixed(1)}M</span>
                      <span className="text-slate-500">{pct}% do total</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
