'use client'

import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { equipment } from '@/data/miningData'

const COLORS = { operational: '#10B981', maintenance: '#F59E0B', breakdown: '#EF4444' }
const LABELS = { operational: 'Operacional', maintenance: 'Manutenção', breakdown: 'Avaria' }

export default function EquipmentStatusChart() {
  const counts = equipment.reduce((acc, eq) => {
    acc[eq.status] = (acc[eq.status] ?? 0) + 1
    return acc
  }, {} as Record<string, number>)

  const data = Object.entries(counts).map(([status, count]) => ({
    name: LABELS[status as keyof typeof LABELS] ?? status,
    value: count,
    status,
  }))

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null
    const d = payload[0]
    return (
      <div className="rounded-xl p-3 text-xs shadow-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: d.payload.fill }} />
          <span className="text-white font-semibold">{d.name}: {d.value} equipamentos</span>
        </div>
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          innerRadius="50%"
          outerRadius="75%"
          paddingAngle={3}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry) => (
            <Cell key={entry.status} fill={COLORS[entry.status as keyof typeof COLORS] ?? '#64748B'} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '12px', color: '#94A3B8', paddingTop: '4px' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
