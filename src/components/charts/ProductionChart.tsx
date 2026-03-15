'use client'

import React from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'
import { getConsolidatedDailyProduction } from '@/data/miningData'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload
  return (
    <div className="rounded-xl p-3 text-xs shadow-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}>
      <p className="text-slate-300 font-semibold mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-slate-400">{p.name}:</span>
          <span className="text-white font-semibold">
            {p.dataKey === 'carats'
              ? `${p.value.toLocaleString('pt-PT')} ct`
              : `$${(p.value / 1_000_000).toFixed(2)}M`
            }
          </span>
        </div>
      ))}
    </div>
  )
}

export default function ProductionChart() {
  const data = getConsolidatedDailyProduction().map(d => ({
    ...d,
    dateLabel: format(parseISO(d.date), 'dd MMM', { locale: ptBR }),
  }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gradCarats" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
        <XAxis
          dataKey="dateLabel"
          tick={{ fill: '#64748B', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          interval={4}
        />
        <YAxis
          yAxisId="carats"
          tick={{ fill: '#64748B', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `${(v / 1000).toFixed(0)}k`}
          width={40}
        />
        <YAxis
          yAxisId="revenue"
          orientation="right"
          tick={{ fill: '#64748B', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${(v / 1_000_000).toFixed(0)}M`}
          width={45}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '12px', color: '#94A3B8', paddingTop: '8px' }}
          formatter={(value) => value === 'carats' ? 'Quilates (ct)' : 'Receita (USD)'}
        />
        <Area
          yAxisId="carats"
          type="monotone"
          dataKey="carats"
          stroke="#F59E0B"
          strokeWidth={2}
          fill="url(#gradCarats)"
          dot={false}
          activeDot={{ r: 4, fill: '#F59E0B' }}
        />
        <Area
          yAxisId="revenue"
          type="monotone"
          dataKey="revenue"
          stroke="#3B82F6"
          strokeWidth={2}
          fill="url(#gradRevenue)"
          dot={false}
          activeDot={{ r: 4, fill: '#3B82F6' }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
