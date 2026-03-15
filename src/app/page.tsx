'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Mail, AlertCircle, ChevronRight, Users, Shield, BarChart3 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import ENDIAMALogo from '@/components/ENDIAMALogo'

const demoAccounts = [
  { role: 'Administrador', email: 'antonio.gomes@endiama.ao', color: 'bg-red-500' },
  { role: 'RH', email: 'maria.fernanda@endiama.ao', color: 'bg-blue-500' },
  { role: 'Gestor', email: 'carlos.baptista@endiama.ao', color: 'bg-purple-500' },
  { role: 'Colaborador', email: 'joao.sebastiao@endiama.ao', color: 'bg-orange-500' },
]

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('demo1234')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) router.replace('/dashboard')
  }, [user, isLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Preencha todos os campos.'); return }
    setLoading(true)
    const ok = await login(email, password)
    if (ok) {
      router.replace('/dashboard')
    } else {
      setError('Credenciais inválidas. Use uma das contas de demonstração abaixo.')
      setLoading(false)
    }
  }

  const fillDemo = (demoEmail: string) => {
    setEmail(demoEmail)
    setPassword('demo1234')
    setError('')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #0B7A4B 0%, #085c38 60%, #04391f 100%)' }}>
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-medium">A carregar...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex" style={{ background: 'linear-gradient(135deg, #0B7A4B 0%, #085c38 60%, #04391f 100%)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-12 text-white">
        {/* Official logo – white version on green background */}
        <div>
          <ENDIAMALogo size="lg" />
        </div>

        <div>
          <h2 className="text-4xl font-bold mb-4 leading-tight">
            Sistema de Avaliação de<br />
            <span className="text-yellow-300">Desempenho 360°</span>
          </h2>
          <p className="text-green-200 text-lg mb-8 leading-relaxed">
            Plataforma corporativa para gestão, análise e desenvolvimento do capital humano.
          </p>

          <div className="grid grid-cols-1 gap-4">
            {[
              { icon: Users, title: 'Avaliação 360°', desc: 'Múltiplas perspectivas de avaliação' },
              { icon: BarChart3, title: 'Analytics Avançado', desc: 'Relatórios e gráficos executivos' },
              { icon: Shield, title: 'Seguro & Confiável', desc: 'Dados protegidos e permissões por perfil' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-green-200 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-green-300 text-sm">
          © 2025 ENDIAMA E.P. Todos os direitos reservados.
        </p>
      </div>

      {/* Right panel – Login form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            {/* Mobile logo – white logo on green pill */}
            <div className="flex justify-center mb-6 lg:hidden">
              <div
                style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
                className="px-6 py-4 rounded-2xl"
              >
                <ENDIAMALogo size="md" />
              </div>
            </div>

            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900">Bem-vindo de volta</h1>
              <p className="text-gray-500 mt-1">Aceda à sua conta ENDIAMA</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Endereço de Email
                </label>
                <div className="relative">
                  <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="utilizador@endiama.ao"
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-endiama-green focus:ring-2 focus:ring-green-100 transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Palavra-passe
                </label>
                <div className="relative">
                  <Lock size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-endiama-green focus:ring-2 focus:ring-green-100 transition"
                  />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl p-3">
                  <AlertCircle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl font-semibold text-white transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-70"
                style={{ background: loading ? '#6b7280' : 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    A autenticar...
                  </>
                ) : (
                  <>Entrar no Sistema <ChevronRight size={16} /></>
                )}
              </button>
            </form>

            {/* Demo accounts */}
            <div className="mt-6 pt-6 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Contas de Demonstração (senha: demo1234)
              </p>
              <div className="grid grid-cols-2 gap-2">
                {demoAccounts.map(acc => (
                  <button
                    key={acc.email}
                    onClick={() => fillDemo(acc.email)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 hover:border-endiama-green hover:bg-green-50 transition-colors text-left"
                  >
                    <span className={`w-2 h-2 rounded-full ${acc.color} shrink-0`} />
                    <span className="text-xs font-medium text-gray-700 truncate">{acc.role}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
