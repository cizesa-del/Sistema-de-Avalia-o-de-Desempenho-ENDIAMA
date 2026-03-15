'use client'

import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ReferenceLine
} from 'recharts'
import { getConsolidatedDailyProduction } from '@/data/miningData'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl p-3 text-xs shadow-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}>
      <p className="text-slate-300 font-semibold mb-2">{label}</p>
      {payload.map((p: any) => (
        <div key={p.dataKey} className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
          <span className="text-slate-400 capitalize">{p.name}:</span>
          <span className="text-white font-semibold">${(p.value / 1_000_000).toFixed(2)}M</span>
        </div>
      ))}
    </div>
  )
}

export default function CostRevenueChart() {
  // Use every 3rd day for readability
  const raw = getConsolidatedDailyProduction()
  const data = raw
    .filter((_, i) => i % 3 === 0)
    .map(d => ({
      ...d,
      dateLabel: format(parseISO(d.date), 'dd/MM', { locale: ptBR }),
    }))

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barGap={2}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
        <XAxis
          dataKey="dateLabel"
          tick={{ fill: '#64748B', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: '#64748B', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          tickFormatter={v => `$${(v / 1_000_000).toFixed(0)}M`}
          width={48}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
        <Legend
          wrapperStyle={{ fontSize: '12px', color: '#94A3B8', paddingTop: '8px' }}
          formatter={(v: string) => ({ revenue: 'Receita', cost: 'OPEX', margin: 'Margem' }[v] ?? v)}
        />
        <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} name="revenue" />
        <Bar dataKey="cost"    fill="#EF4444" radius={[4, 4, 0, 0]} name="cost"    opacity={0.8} />
        <Bar dataKey="margin"  fill="#10B981" radius={[4, 4, 0, 0]} name="margin"  opacity={0.9} />
      </BarChart>
    </ResponsiveContainer>
  )
}
