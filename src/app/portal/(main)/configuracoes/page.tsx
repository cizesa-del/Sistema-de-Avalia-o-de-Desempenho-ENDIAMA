'use client'

import React, { useState } from 'react'
import { Settings, Bell, Lock, Database, Globe, Save, RefreshCw, Shield } from 'lucide-react'
import { usePortalAuth } from '@/contexts/PortalAuthContext'
import toast from 'react-hot-toast'

interface ToggleProps { label: string; description: string; value: boolean; onChange: (v: boolean) => void }
function Toggle({ label, description, value, onChange }: ToggleProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div>
        <p className="text-white text-sm font-medium">{label}</p>
        <p className="text-slate-400 text-xs mt-0.5">{description}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        className="relative shrink-0 w-11 h-6 rounded-full transition-all duration-200"
        style={{ background: value ? '#F59E0B' : 'rgba(255,255,255,0.1)' }}
      >
        <span className="absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200"
          style={{ transform: value ? 'translateX(20px)' : 'translateX(0)' }} />
      </button>
    </div>
  )
}

interface SelectFieldProps { label: string; description: string; value: string; options: string[]; onChange: (v: string) => void }
function SelectField({ label, description, value, options, onChange }: SelectFieldProps) {
  return (
    <div className="flex items-start justify-between gap-4 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div>
        <p className="text-white text-sm font-medium">{label}</p>
        <p className="text-slate-400 text-xs mt-0.5">{description}</p>
      </div>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="px-3 py-1.5 rounded-xl text-sm text-white outline-none shrink-0"
        style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}
      >
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  )
}

function SectionCard({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl p-6" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.12)' }}>
          <Icon size={17} className="text-amber-400" />
        </div>
        <h3 className="text-white font-semibold">{title}</h3>
      </div>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '16px' }}>
        {children}
      </div>
    </div>
  )
}

export default function ConfiguracoesPage() {
  const { user } = usePortalAuth()
  const isAdmin = user?.role === 'admin'

  // Notification settings
  const [emailAlerts, setEmailAlerts]     = useState(true)
  const [pushAlerts, setPushAlerts]       = useState(true)
  const [dailyReport, setDailyReport]     = useState(true)
  const [weeklyReport, setWeeklyReport]   = useState(false)

  // System settings
  const [refreshRate, setRefreshRate]     = useState('5 min')
  const [timezone, setTimezone]           = useState('Africa/Luanda')
  const [language, setLanguage]           = useState('Português')
  const [theme, setTheme]                 = useState('Escuro')

  // Security settings
  const [twoFactor, setTwoFactor]         = useState(false)
  const [sessionTimeout, setSessionTimeout] = useState('8 horas')
  const [auditEnabled, setAuditEnabled]   = useState(true)

  // Data settings
  const [dataRetention, setDataRetention] = useState('2 anos')
  const [autoBackup, setAutoBackup]       = useState(true)
  const [compression, setCompression]     = useState(true)

  const handleSave = () => {
    toast.success('Configurações guardadas com sucesso!')
  }

  return (
    <div className="space-y-6">
      {!isAdmin && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.25)' }}>
          <Shield size={16} className="text-amber-400 shrink-0" />
          <p className="text-amber-300">Apenas administradores podem alterar as configurações do sistema. Pode visualizar mas não guardar alterações.</p>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Notifications */}
        <SectionCard icon={Bell} title="Notificações e Alertas">
          <Toggle label="Alertas por Email" description="Receber alertas críticos no email corporativo" value={emailAlerts} onChange={setEmailAlerts} />
          <Toggle label="Notificações Push" description="Notificações em tempo real no browser" value={pushAlerts} onChange={setPushAlerts} />
          <Toggle label="Relatório Diário" description="Enviar resumo diário às 07:00" value={dailyReport} onChange={setDailyReport} />
          <Toggle label="Relatório Semanal" description="Resumo executivo toda segunda-feira" value={weeklyReport} onChange={setWeeklyReport} />
        </SectionCard>

        {/* System */}
        <SectionCard icon={Settings} title="Sistema e Interface">
          <SelectField label="Taxa de Actualização" description="Frequência de actualização dos dashboards" value={refreshRate} options={['1 min', '5 min', '15 min', '30 min']} onChange={setRefreshRate} />
          <SelectField label="Fuso Horário" description="Fuso horário para datas e horas" value={timezone} options={['Africa/Luanda', 'UTC', 'Europe/Lisbon']} onChange={setTimezone} />
          <SelectField label="Idioma" description="Idioma da interface" value={language} options={['Português', 'English', 'Français']} onChange={setLanguage} />
          <SelectField label="Tema" description="Aparência visual do portal" value={theme} options={['Escuro', 'Claro', 'Sistema']} onChange={setTheme} />
        </SectionCard>

        {/* Security */}
        <SectionCard icon={Lock} title="Segurança e Acesso">
          <Toggle label="Autenticação 2 Factores" description="Requerer código OTP ao login" value={twoFactor} onChange={setTwoFactor} />
          <SelectField label="Timeout de Sessão" description="Encerrar sessão após inactividade" value={sessionTimeout} options={['1 hora', '4 horas', '8 horas', '24 horas']} onChange={setSessionTimeout} />
          <Toggle label="Auditoria Completa" description="Registar todas as acções dos utilizadores" value={auditEnabled} onChange={setAuditEnabled} />
        </SectionCard>

        {/* Data */}
        <SectionCard icon={Database} title="Dados e Armazenamento">
          <SelectField label="Retenção de Dados" description="Período de retenção dos dados operacionais" value={dataRetention} options={['1 ano', '2 anos', '5 anos', '10 anos']} onChange={setDataRetention} />
          <Toggle label="Backup Automático" description="Backup diário às 02:00 (servidor Luanda)" value={autoBackup} onChange={setAutoBackup} />
          <Toggle label="Compressão de Dados" description="Comprimir dados históricos (>90 dias)" value={compression} onChange={setCompression} />
        </SectionCard>
      </div>

      {/* System info */}
      <div className="rounded-2xl p-6" style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-2 mb-4">
          <Globe size={16} className="text-amber-400" />
          <h3 className="text-white font-semibold">Informação do Sistema</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Versão do Portal', value: 'v1.0.0' },
            { label: 'Ambiente',         value: 'Produção' },
            { label: 'Última Build',     value: '2026-03-15' },
            { label: 'Servidor',         value: 'Luanda DC-01' },
            { label: 'Base de Dados',    value: 'PostgreSQL 16' },
            { label: 'Backend',          value: 'NestJS 10' },
            { label: 'Frontend',         value: 'Next.js 14' },
            { label: 'Uptime',           value: '99.98%' },
          ].map(s => (
            <div key={s.label} className="p-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <p className="text-slate-400 text-xs">{s.label}</p>
              <p className="text-white text-sm font-semibold mt-0.5">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          disabled={!isAdmin}
          className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-opacity disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}
        >
          <Save size={16} /> Guardar Configurações
        </button>
      </div>
    </div>
  )
}
