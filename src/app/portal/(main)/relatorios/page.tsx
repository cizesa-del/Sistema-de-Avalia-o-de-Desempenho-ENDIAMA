'use client'

import React, { useState } from 'react'
import { FileText, Download, RefreshCw, Plus, FileSpreadsheet, File, Clock } from 'lucide-react'
import { reports as initialReports } from '@/data/miningData'
import type { ReportRecord, ReportStatus } from '@/lib/portal-types'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const typeConfig = {
  production:  { label: 'Produção',   color: 'text-amber-400',   bg: 'rgba(245,158,11,0.12)' },
  financial:   { label: 'Financeiro', color: 'text-blue-400',    bg: 'rgba(59,130,246,0.12)' },
  operational: { label: 'Operacional',color: 'text-purple-400',  bg: 'rgba(168,85,247,0.12)' },
  executive:   { label: 'Executivo',  color: 'text-emerald-400', bg: 'rgba(16,185,129,0.12)' },
}

const formatIcon = {
  pdf:   <File size={14} className="text-red-400" />,
  excel: <FileSpreadsheet size={14} className="text-emerald-400" />,
  csv:   <FileText size={14} className="text-blue-400" />,
}

const statusConfig: Record<ReportStatus, { label: string; bg: string; text: string }> = {
  generated:  { label: 'Gerado',     bg: 'rgba(16,185,129,0.12)',  text: 'text-emerald-400' },
  scheduled:  { label: 'Agendado',   bg: 'rgba(59,130,246,0.12)',  text: 'text-blue-400' },
  generating: { label: 'A gerar…',   bg: 'rgba(245,158,11,0.12)',  text: 'text-amber-400' },
}

const newReportTemplates = [
  { label: 'Relatório Executivo', type: 'executive',   format: 'pdf'   },
  { label: 'Produção Semanal',    type: 'production',  format: 'excel' },
  { label: 'Análise Financeira',  type: 'financial',   format: 'pdf'   },
  { label: 'Relatório Operacional', type: 'operational', format: 'excel' },
]

export default function RelatoriosPage() {
  const [reports, setReports]   = useState<ReportRecord[]>(initialReports)
  const [filterType, setFilter] = useState<string>('all')
  const [showNew, setShowNew]   = useState(false)

  const filtered = filterType === 'all' ? reports : reports.filter(r => r.type === filterType)

  const handleGenerate = (tpl: typeof newReportTemplates[0]) => {
    const now = new Date()
    const newReport: ReportRecord = {
      id: `rpt-${Date.now()}`,
      name: `${tpl.label} – ${now.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })}`,
      type: tpl.type as ReportRecord['type'],
      format: tpl.format as ReportRecord['format'],
      createdAt: now.toISOString(),
      createdBy: 'Utilizador Actual',
      period: now.toLocaleDateString('pt-PT', { month: 'long', year: 'numeric' }),
      status: 'generating',
      sizeKb: 0,
    }
    setReports(prev => [newReport, ...prev])
    setShowNew(false)

    setTimeout(() => {
      setReports(prev => prev.map(r =>
        r.id === newReport.id
          ? { ...r, status: 'generated', sizeKb: Math.floor(Math.random() * 2000 + 400) }
          : r
      ))
      toast.success(`Relatório "${newReport.name}" gerado com sucesso!`)
    }, 2500)
  }

  const handleDownload = (r: ReportRecord) => {
    if (r.status !== 'generated') return
    toast.success(`A descarregar "${r.name}"…`)
  }

  return (
    <div className="space-y-6">
      {/* Header actions */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Type filter */}
        <div className="flex gap-1.5 p-1 rounded-xl flex-1" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}>
          {['all', 'executive', 'production', 'financial', 'operational'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={clsx('px-3 py-1.5 rounded-lg text-xs font-semibold transition-all capitalize', filterType === f ? 'text-white' : 'text-slate-400 hover:text-white')}
              style={filterType === f ? { background: 'rgba(245,158,11,0.2)', color: '#F59E0B' } : {}}
            >
              {f === 'all' ? 'Todos' : typeConfig[f as keyof typeof typeConfig]?.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowNew(!showNew)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
          style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}
        >
          <Plus size={16} /> Novo Relatório
        </button>
      </div>

      {/* New report panel */}
      {showNew && (
        <div className="rounded-2xl p-5" style={{ background: '#0D1F3C', border: '1px solid rgba(245,158,11,0.25)' }}>
          <h3 className="text-white font-semibold mb-3">Gerar Novo Relatório</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {newReportTemplates.map(tpl => (
              <button
                key={tpl.label}
                onClick={() => handleGenerate(tpl)}
                className="flex flex-col items-start gap-2 p-4 rounded-xl text-left transition-all hover:scale-[1.02]"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="flex items-center gap-2">
                  {formatIcon[tpl.format as keyof typeof formatIcon]}
                  <span className={`text-xs font-semibold ${typeConfig[tpl.type as keyof typeof typeConfig]?.color}`}>
                    {typeConfig[tpl.type as keyof typeof typeConfig]?.label}
                  </span>
                </div>
                <p className="text-white text-xs font-medium">{tpl.label}</p>
                <p className="text-slate-500 text-xs">.{tpl.format.toUpperCase()}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Reports table */}
      <div className="rounded-2xl overflow-hidden" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div>
            <h3 className="text-white font-semibold">Histórico de Relatórios</h3>
            <p className="text-slate-400 text-xs mt-0.5">{filtered.length} relatórios</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                {['Relatório', 'Tipo', 'Formato', 'Período', 'Criado por', 'Data', 'Estado', 'Ação'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-slate-500 px-5 py-3 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((r, i) => {
                const tc = typeConfig[r.type]
                const sc = statusConfig[r.status]
                return (
                  <tr key={r.id} className="hover:bg-white/5 transition-colors" style={{ borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {formatIcon[r.format]}
                        <div>
                          <p className="text-white text-xs font-medium">{r.name}</p>
                          {r.sizeKb > 0 && <p className="text-slate-500 text-xs">{r.sizeKb > 1024 ? `${(r.sizeKb / 1024).toFixed(1)} MB` : `${r.sizeKb} KB`}</p>}
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-1 rounded-lg font-semibold ${tc.color}`} style={{ background: tc.bg }}>{tc.label}</span>
                    </td>
                    <td className="px-5 py-3 text-slate-300 text-xs font-mono uppercase">{r.format}</td>
                    <td className="px-5 py-3 text-slate-300 text-xs whitespace-nowrap">{r.period}</td>
                    <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">{r.createdBy}</td>
                    <td className="px-5 py-3 text-slate-400 text-xs whitespace-nowrap">
                      {new Date(r.createdAt).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-5 py-3">
                      <span className={clsx('flex items-center gap-1.5 text-xs font-semibold w-fit px-2 py-1 rounded-lg', sc.text)} style={{ background: sc.bg }}>
                        {r.status === 'generating' && <RefreshCw size={11} className="animate-spin" />}
                        {r.status === 'scheduled' && <Clock size={11} />}
                        {sc.label}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <button
                        onClick={() => handleDownload(r)}
                        disabled={r.status !== 'generated'}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all disabled:opacity-30"
                        style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.25)', color: '#93C5FD' }}
                      >
                        <Download size={12} /> Baixar
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
