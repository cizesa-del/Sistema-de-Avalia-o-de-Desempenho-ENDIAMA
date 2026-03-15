import React from 'react'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import clsx from 'clsx'

interface KPICardProps {
  label: string
  value: string
  unit?: string
  change?: number
  trend?: 'up' | 'down' | 'stable'
  status?: 'good' | 'warning' | 'critical'
  icon: React.ReactNode
  target?: string
  subtitle?: string
}

export default function KPICard({
  label, value, unit, change, trend = 'stable', status = 'good', icon, target, subtitle
}: KPICardProps) {
  const statusStyles = {
    good:     { border: 'rgba(16,185,129,0.25)', glow: 'rgba(16,185,129,0.08)', badge: 'text-emerald-400 bg-emerald-500/10' },
    warning:  { border: 'rgba(245,158,11,0.25)',  glow: 'rgba(245,158,11,0.08)',  badge: 'text-amber-400 bg-amber-500/10' },
    critical: { border: 'rgba(239,68,68,0.25)',   glow: 'rgba(239,68,68,0.08)',   badge: 'text-red-400 bg-red-500/10' },
  }

  const trendEl = trend === 'up'
    ? <TrendingUp size={13} className="text-emerald-400" />
    : trend === 'down'
    ? <TrendingDown size={13} className="text-red-400" />
    : <Minus size={13} className="text-slate-400" />

  const changeColor = change !== undefined
    ? (trend === 'up' ? 'text-emerald-400' : trend === 'down' ? 'text-red-400' : 'text-slate-400')
    : 'text-slate-400'

  const s = statusStyles[status]

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-3 relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #0F2545, #0D1F3C)`,
        border: `1px solid ${s.border}`,
        boxShadow: `0 0 20px ${s.glow}`,
      }}
    >
      {/* Icon + label */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)' }}
        >
          <span className="text-amber-400">{icon}</span>
        </div>
        {change !== undefined && (
          <div className={clsx('flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg', s.badge)}>
            {trendEl}
            <span className={changeColor}>{change > 0 ? '+' : ''}{change}%</span>
          </div>
        )}
      </div>

      {/* Value */}
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-white font-bold text-2xl leading-none">{value}</span>
          {unit && <span className="text-slate-400 text-sm font-medium">{unit}</span>}
        </div>
        <p className="text-slate-400 text-xs mt-1 font-medium">{label}</p>
        {subtitle && <p className="text-slate-500 text-xs mt-0.5">{subtitle}</p>}
      </div>

      {/* Target */}
      {target && (
        <div className="flex items-center gap-1.5">
          <span className="text-slate-500 text-xs">Meta:</span>
          <span className="text-slate-300 text-xs font-medium">{target}</span>
        </div>
      )}
    </div>
  )
}
