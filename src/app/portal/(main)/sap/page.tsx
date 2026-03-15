'use client'

import React, { useState } from 'react'
import { Plug, RefreshCw, CheckCircle2, XCircle, AlertCircle, Loader2, Database, ArrowRight } from 'lucide-react'
import { sapIntegrations as initialIntegrations } from '@/data/miningData'
import type { SAPIntegration } from '@/lib/portal-types'
import toast from 'react-hot-toast'
import clsx from 'clsx'

const statusConfig = {
  connected:    { label: 'Conectado',    icon: <CheckCircle2 size={14} />, text: 'text-emerald-400', bg: 'rgba(16,185,129,0.12)',  border: 'rgba(16,185,129,0.25)' },
  disconnected: { label: 'Desconectado', icon: <XCircle size={14} />,      text: 'text-slate-400',   bg: 'rgba(100,116,139,0.12)', border: 'rgba(100,116,139,0.25)' },
  error:        { label: 'Erro',         icon: <AlertCircle size={14} />,  text: 'text-red-400',     bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.25)' },
  syncing:      { label: 'Sincronizando',icon: <Loader2 size={14} className="animate-spin" />, text: 'text-blue-400', bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)' },
}

const moduleColors: Record<string, string> = {
  MM: '#F59E0B', PM: '#3B82F6', FI: '#10B981', CO: '#8B5CF6', BI: '#EC4899',
}

const etlSteps = [
  { step: 1, label: 'Extracção SAP', desc: 'BAPI / RFC / IDoc', color: '#F59E0B' },
  { step: 2, label: 'Transformação', desc: 'Limpeza e mapeamento', color: '#3B82F6' },
  { step: 3, label: 'Validação',     desc: 'Regras de negócio', color: '#8B5CF6' },
  { step: 4, label: 'Carregamento',  desc: 'PostgreSQL / Data Lake', color: '#10B981' },
  { step: 5, label: 'Portal',        desc: 'Dashboard em tempo real', color: '#EC4899' },
]

export default function SAPPage() {
  const [integrations, setIntegrations] = useState<SAPIntegration[]>(initialIntegrations)
  const [syncing, setSyncing] = useState<string | null>(null)

  const handleSync = (module: string) => {
    setSyncing(module)
    toast.loading(`A sincronizar SAP ${module}…`, { id: `sync-${module}` })
    setTimeout(() => {
      setIntegrations(prev => prev.map(i =>
        i.module === module
          ? { ...i, status: 'connected', lastSync: new Date().toISOString(), recordsSync: i.recordsSync + Math.floor(Math.random() * 500) }
          : i
      ))
      setSyncing(null)
      toast.success(`SAP ${module} sincronizado com sucesso!`, { id: `sync-${module}` })
    }, 2500)
  }

  const connected   = integrations.filter(i => i.status === 'connected').length
  const withError   = integrations.filter(i => i.status === 'error').length
  const totalRecords = integrations.reduce((s, i) => s + i.recordsSync, 0)

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Módulos Conectados', value: `${connected}/${integrations.length}`, color: 'text-emerald-400' },
          { label: 'Com Erros',          value: withError,                              color: 'text-red-400' },
          { label: 'Registos Sincron.',  value: totalRecords.toLocaleString('pt-PT'),  color: 'text-amber-400' },
        ].map(s => (
          <div key={s.label} className="rounded-2xl p-5 flex items-center gap-4" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
            <Database size={24} className={s.color} />
            <div>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-slate-400 text-xs">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ETL Pipeline */}
      <div className="rounded-2xl p-6" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-white font-semibold mb-1">Pipeline ETL – Arquitectura de Integração</h3>
        <p className="text-slate-400 text-xs mb-6">Fluxo de dados SAP → Portal Mineiro</p>

        <div className="flex flex-wrap items-center gap-2">
          {etlSteps.map((step, idx) => (
            <React.Fragment key={step.step}>
              <div className="flex flex-col items-center gap-2 min-w-[120px]">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                  style={{ background: `${step.color}22`, border: `1px solid ${step.color}44` }}
                >
                  <span style={{ color: step.color }}>{step.step}</span>
                </div>
                <div className="text-center">
                  <p className="text-white text-xs font-semibold">{step.label}</p>
                  <p className="text-slate-500 text-xs">{step.desc}</p>
                </div>
              </div>
              {idx < etlSteps.length - 1 && (
                <ArrowRight size={16} className="text-slate-600 shrink-0" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* SAP Module cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {integrations.map(integ => {
          const sc = statusConfig[integ.status]
          const isSync = syncing === integ.module
          const mc = moduleColors[integ.module]

          return (
            <div
              key={integ.module}
              className="rounded-2xl p-5 flex flex-col gap-4"
              style={{ background: '#0D1F3C', border: `1px solid ${sc.border}` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-base"
                    style={{ background: `${mc}22`, border: `1px solid ${mc}44`, color: mc }}
                  >
                    SAP<br /><span className="text-xs">{integ.module}</span>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{integ.name}</p>
                    <p className="text-slate-500 text-xs font-mono">{integ.version}</p>
                  </div>
                </div>
                <div className={clsx('flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1.5 rounded-xl', sc.text)} style={{ background: sc.bg }}>
                  {sc.icon} {sc.label}
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-400 text-xs leading-relaxed">{integ.description}</p>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-white font-bold text-lg">{integ.recordsSync.toLocaleString('pt-PT')}</p>
                  <p className="text-slate-500 text-xs">Registos sincronizados</p>
                </div>
                <div className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <p className="text-white font-bold text-xs">{new Date(integ.lastSync).toLocaleString('pt-PT', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</p>
                  <p className="text-slate-500 text-xs">Última sincronização</p>
                </div>
              </div>

              {/* Endpoint */}
              <div className="px-3 py-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
                <p className="text-slate-500 text-xs mb-1">Endpoint</p>
                <p className="text-slate-300 text-xs font-mono truncate">{integ.endpoint}</p>
              </div>

              {/* Sync button */}
              <button
                onClick={() => handleSync(integ.module)}
                disabled={isSync || syncing !== null}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all disabled:opacity-50"
                style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}
              >
                {isSync ? (
                  <><Loader2 size={14} className="animate-spin" /> A sincronizar…</>
                ) : (
                  <><RefreshCw size={14} /> Sincronizar Agora</>
                )}
              </button>
            </div>
          )
        })}
      </div>

      {/* API Connectors info */}
      <div className="rounded-2xl p-6" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <h3 className="text-white font-semibold mb-4">Conectores Disponíveis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'API REST / JSON',   desc: 'Integração directa via API REST com autenticação OAuth 2.0 e tokens JWT. Suporta polling e webhooks.', tags: ['REST', 'OAuth', 'JSON', 'Webhook'] },
            { title: 'ETL Automatizado',  desc: 'Pipeline ETL agendado com Apache NiFi. Extracção, transformação e carregamento automático a cada 4 horas.', tags: ['NiFi', 'ETL', 'Agendado', 'Batch'] },
            { title: 'SAP Web Services',  desc: 'Consumo de BAPIs e RFCs via Web Services SOAP/BAPI. Suporte a IDocs para troca de documentos electrónicos.', tags: ['BAPI', 'RFC', 'IDoc', 'SOAP'] },
          ].map(c => (
            <div key={c.title} className="p-4 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="text-white font-semibold text-sm mb-2">{c.title}</p>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">{c.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.tags.map(t => (
                  <span key={t} className="text-xs px-2 py-0.5 rounded text-amber-400 font-medium" style={{ background: 'rgba(245,158,11,0.1)' }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
