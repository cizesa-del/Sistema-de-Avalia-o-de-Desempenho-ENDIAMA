'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Mail, AlertCircle, ChevronRight, Gem, Activity, BarChart3, Shield } from 'lucide-react'
import { usePortalAuth } from '@/contexts/PortalAuthContext'

const demoAccounts = [
  { role: 'Administrador', email: 'antonio.figueiredo@endiama.ao', color: 'bg-red-500',    desc: 'Acesso total ao sistema' },
  { role: 'Gestor',        email: 'maria.kiluanje@endiama.ao',     color: 'bg-blue-500',   desc: 'Dashboards e relatórios' },
  { role: 'Analista',      email: 'carlos.baptista@endiama.ao',    color: 'bg-purple-500', desc: 'Dados e análises' },
  { role: 'Utilizador',    email: 'joao.neto@endiama.ao',          color: 'bg-slate-400',  desc: 'Visualização básica' },
]

const features = [
  { icon: Activity,    title: 'Monitorização em Tempo Real',    desc: 'Acompanhe 5 minas activas e 55+ equipamentos' },
  { icon: BarChart3,   title: 'Dashboards Analíticos',          desc: 'KPIs estratégicos, gráficos interactivos e drill-down' },
  { icon: Shield,      title: 'Segurança e Auditoria',          desc: 'Rastreio completo de acessos e alterações' },
]

export default function PortalLoginPage() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('demo1234')
  const [showPass, setShowPass] = useState(false)
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const { login, user, isLoading } = usePortalAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) router.replace('/portal/dashboard')
  }, [user, isLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Preencha todos os campos.'); return }
    setLoading(true)
    const ok = await login(email, password)
    if (ok) {
      router.replace('/portal/dashboard')
    } else {
      setError('Credenciais inválidas. Seleccione uma conta de demonstração abaixo.')
      setLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0A1628' }}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-slate-300 font-medium">Portal Mineiro · A carregar…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#0A1628' }}>
      {/* ── Left panel ── */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 p-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0D1F3C 0%, #0A1628 100%)', borderRight: '1px solid rgba(255,255,255,0.06)' }}
      >
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-5" style={{ background: '#F59E0B', filter: 'blur(80px)' }} />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-5" style={{ background: '#3B82F6', filter: 'blur(80px)' }} />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}>
              <Gem size={22} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-xl leading-none">Portal Mineiro</p>
              <p className="text-amber-400 text-sm font-medium">ENDIAMA E.P.</p>
            </div>
          </div>
        </div>

        {/* Middle content */}
        <div className="relative z-10">
          <h2 className="text-4xl font-bold text-white mb-3 leading-tight">
            Plataforma de<br />
            <span className="text-amber-400">Monitorização Mineira</span>
          </h2>
          <p className="text-slate-400 text-base mb-10 leading-relaxed max-w-md">
            Visibilidade total sobre as operações de extracção de diamantes em Angola.
            Decisões estratégicas suportadas por dados em tempo real.
          </p>

          <div className="space-y-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl p-4"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.15)' }}>
                  <Icon size={18} className="text-amber-400" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{title}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="relative z-10 grid grid-cols-3 gap-4">
          {[
            { value: '5', label: 'Minas Activas' },
            { value: '55+', label: 'Equipamentos' },
            { value: '9 M ct', label: 'Produção Anual' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <p className="text-amber-400 font-bold text-2xl">{s.value}</p>
              <p className="text-slate-400 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel – Login form ── */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex justify-center mb-8 lg:hidden">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}>
                <Gem size={22} className="text-white" />
              </div>
              <div>
                <p className="text-white font-bold text-xl">Portal Mineiro</p>
                <p className="text-amber-400 text-sm">ENDIAMA E.P.</p>
              </div>
            </div>
          </div>

          <div
            className="rounded-3xl p-8"
            style={{ background: '#0D1F3C', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-white">Acesso ao Portal</h1>
              <p className="text-slate-400 mt-1 text-sm">Autentique-se com as credenciais corporativas</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Email Corporativo</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => { setEmail(e.target.value); setError('') }}
                    placeholder="utilizador@endiama.ao"
                    className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.05)',
                      border: error ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.1)',
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-1.5">Palavra-passe</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl text-sm text-white placeholder-slate-600 outline-none transition-all"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-start gap-2 rounded-xl p-3 text-sm" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}>
                  <AlertCircle size={15} className="text-red-400 shrink-0 mt-0.5" />
                  <span className="text-red-300">{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-white flex items-center justify-center gap-2 transition-opacity disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg,#F59E0B,#D97706)' }}
              >
                {loading ? (
                  <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />A autenticar…</>
                ) : (
                  <>Entrar no Portal <ChevronRight size={16} /></>
                )}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Contas de demonstração · senha: demo1234
              </p>
              <div className="grid grid-cols-2 gap-2">
                {demoAccounts.map(acc => (
                  <button
                    key={acc.email}
                    onClick={() => { setEmail(acc.email); setPassword('demo1234'); setError('') }}
                    className="flex items-start gap-2 px-3 py-2.5 rounded-xl text-left transition-colors"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <span className={`w-2 h-2 rounded-full ${acc.color} shrink-0 mt-1`} />
                    <div>
                      <p className="text-xs font-semibold text-slate-200">{acc.role}</p>
                      <p className="text-xs text-slate-500">{acc.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-slate-600 text-xs mt-6">
            © 2026 ENDIAMA E.P. · Portal Mineiro v1.0
          </p>
        </div>
      </div>
    </div>
  )
}
