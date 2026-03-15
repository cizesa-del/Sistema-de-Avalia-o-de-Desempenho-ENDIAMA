'use client'

import React from 'react'
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { mines, productionRecords } from '@/data/miningData'

export default function MineComparisonChart() {
  const today = '2026-03-15'

  const data = mines.map(mine => {
    const rec = productionRecords.find(r => r.date === today && r.mineId === mine.id)
    const utilPct  = rec ? rec.equipmentUtilPct : 0
    const prodPct  = rec ? Math.round((rec.carats / mine.capacityPerDay) * 100) : 0
    const gemPct   = rec ? rec.gemPct : 0
    const statusPt = mine.status === 'active' ? 85 : mine.status === 'maintenance' ? 30 : 0
    return {
      mine: mine.code,
      'Produção %': prodPct,
      'Utilização': utilPct,
      'Qualidade': gemPct,
      'Estado': statusPt,
    }
  })

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null
    const d = payload[0]?.payload
    return (
      <div className="rounded-xl p-3 text-xs shadow-xl" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="text-amber-400 font-bold mb-1">{d?.mine}</p>
        {Object.entries(d ?? {}).filter(([k]) => k !== 'mine').map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4">
            <span className="text-slate-400">{k}:</span>
            <span className="text-white font-semibold">{String(v)}%</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} outerRadius="75%">
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis dataKey="mine" tick={{ fill: '#94A3B8', fontSize: 12 }} />
        <Tooltip content={<CustomTooltip />} />
        <Radar name="Produção %" dataKey="Produção %" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} strokeWidth={2} />
        <Radar name="Utilização"  dataKey="Utilização"  stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1}  strokeWidth={2} />
        <Radar name="Qualidade"   dataKey="Qualidade"   stroke="#10B981" fill="#10B981" fillOpacity={0.1}  strokeWidth={2} />
      </RadarChart>
    </ResponsiveContainer>
  )
}
