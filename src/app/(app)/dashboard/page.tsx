'use client'

import React from 'react'
import {
  Users, ClipboardList, CheckCircle, Clock, TrendingUp,
  Award, AlertTriangle, Building2, Zap
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, Legend, Cell
} from 'recharts'
import Header from '@/components/Header'
import StatCard from '@/components/ui/StatCard'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { useAuth } from '@/contexts/AuthContext'
import { mockPerformanceResults, mockDepartments, mockCycles, monthlyEvolutionData, mockUsers } from '@/data/mockData'
import clsx from 'clsx'

const COLORS = ['#0B7A4B', '#2563eb', '#d97706', '#7c3aed', '#dc2626', '#059669']

const classificationConfig = {
  excelente: { label: 'Excelente', variant: 'success' as const, color: '#0B7A4B' },
  bom: { label: 'Bom', variant: 'info' as const, color: '#2563eb' },
  satisfatorio: { label: 'Satisfatório', variant: 'warning' as const, color: '#d97706' },
  insatisfatorio: { label: 'Insatisfatório', variant: 'error' as const, color: '#dc2626' },
}

const talentConfig = {
  alto_potencial: { label: '⭐ Alto Potencial', color: 'text-yellow-700 bg-yellow-50' },
  solido: { label: '✓ Sólido', color: 'text-green-700 bg-green-50' },
  a_desenvolver: { label: '↗ A Desenvolver', color: 'text-blue-700 bg-blue-50' },
  critico: { label: '⚠ Crítico', color: 'text-red-700 bg-red-50' },
}

export default function DashboardPage() {
  const { user } = useAuth()
  const activeCycle = mockCycles.find(c => c.status === 'ativo')
  const completionRate = activeCycle
    ? Math.round((activeCycle.evaluationsCompleted / activeCycle.evaluationsTotal) * 100)
    : 0
  const avgScore = mockPerformanceResults.reduce((s, r) => s + r.finalScore, 0) / mockPerformanceResults.length
  const topPerformers = [...mockPerformanceResults].sort((a, b) => b.finalScore - a.finalScore).slice(0, 5)
  const lowPerformers = [...mockPerformanceResults].sort((a, b) => a.finalScore - b.finalScore).slice(0, 3)

  const departmentChartData = mockDepartments.map(d => ({
    name: d.name.split(' ')[0],
    fullName: d.name,
    media: d.avgPerformance,
    colaboradores: d.collaboratorsCount,
  }))

  const radarData = [
    { subject: 'Comp. Técnica', A: 4.4 },
    { subject: 'Produtividade', A: 4.1 },
    { subject: 'Equipa', A: 4.1 },
    { subject: 'Comunicação', A: 4.1 },
    { subject: 'Liderança', A: 3.6 },
    { subject: 'Compromisso', A: 4.3 },
    { subject: 'Inovação', A: 3.9 },
  ]

  const distributionData = [
    { name: 'Excelente', value: mockPerformanceResults.filter(r => r.classification === 'excelente').length, color: '#0B7A4B' },
    { name: 'Bom', value: mockPerformanceResults.filter(r => r.classification === 'bom').length, color: '#2563eb' },
    { name: 'Satisfatório', value: mockPerformanceResults.filter(r => r.classification === 'satisfatorio').length, color: '#d97706' },
    { name: 'Insatisfatório', value: mockPerformanceResults.filter(r => r.classification === 'insatisfatorio').length, color: '#dc2626' },
  ]

  return (
    <div className="animate-fade-in">
      <Header
        title="Dashboard Executivo"
        subtitle={`Ciclo Activo: ${activeCycle?.name ?? 'Nenhum'}`}
      />

      <div className="p-6 space-y-6">
        {/* Welcome banner */}
        <div
          className="rounded-2xl p-6 text-white relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0B7A4B 0%, #085c38 100%)' }}
        >
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-1">
              Bem-vindo, {user?.name.split(' ')[0]} {user?.name.split(' ')[1]}! 👋
            </h2>
            <p className="text-green-200 text-sm">
              Acompanhe o desempenho dos colaboradores da organização em tempo real.
            </p>
            {activeCycle && (
              <div className="mt-4 flex items-center gap-4">
                <div className="bg-white/20 rounded-xl px-4 py-2">
                  <p className="text-xs text-green-200">Ciclo Activo</p>
                  <p className="font-semibold text-sm">{activeCycle.name}</p>
                </div>
                <div className="bg-white/20 rounded-xl px-4 py-2">
                  <p className="text-xs text-green-200">Progresso</p>
                  <p className="font-semibold text-sm">{activeCycle.evaluationsCompleted}/{activeCycle.evaluationsTotal} avaliações ({completionRate}%)</p>
                </div>
                <div className="bg-white/20 rounded-xl px-4 py-2">
                  <p className="text-xs text-green-200">Prazo</p>
                  <p className="font-semibold text-sm">{new Date(activeCycle.endDate).toLocaleDateString('pt-AO')}</p>
                </div>
              </div>
            )}
          </div>
          {/* Decorative */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-10">
            <svg width="160" height="160" viewBox="0 0 64 64" fill="white">
              <polygon points="32,4 58,22 32,60 6,22" />
            </svg>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Colaboradores"
            value={mockUsers.filter(u => u.status === 'ativo').length}
            subtitle="Colaboradores activos"
            icon={Users}
            trend={{ value: 5.2, label: 'vs ano anterior' }}
            color="green"
          />
          <StatCard
            title="Avaliações Concluídas"
            value={activeCycle?.evaluationsCompleted ?? 0}
            subtitle={`de ${activeCycle?.evaluationsTotal ?? 0} no ciclo actual`}
            icon={CheckCircle}
            trend={{ value: completionRate, label: '% de conclusão' }}
            color="blue"
          />
          <StatCard
            title="Avaliações Pendentes"
            value={(activeCycle?.evaluationsTotal ?? 0) - (activeCycle?.evaluationsCompleted ?? 0)}
            subtitle="A aguardar conclusão"
            icon={Clock}
            color="orange"
          />
          <StatCard
            title="Média de Desempenho"
            value={avgScore.toFixed(2)}
            subtitle="Pontuação global (escala 1–5)"
            icon={TrendingUp}
            trend={{ value: 3.1, label: 'vs semestre anterior' }}
            color="gold"
          />
        </div>

        {/* Progress bar */}
        {activeCycle && (
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Zap size={18} className="text-endiama-green" />
                <span className="font-semibold text-gray-900">Progresso do Ciclo Actual</span>
              </div>
              <span className="text-sm font-bold text-endiama-green">{completionRate}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-1000"
                style={{ width: `${completionRate}%`, background: 'linear-gradient(90deg, #0B7A4B, #0d9b5e)' }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>{activeCycle.evaluationsCompleted} concluídas</span>
              <span>{activeCycle.evaluationsTotal - activeCycle.evaluationsCompleted} pendentes</span>
            </div>
          </div>
        )}

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Department avg bar chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Building2 size={18} className="text-endiama-green" />
              Média de Desempenho por Departamento
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={departmentChartData} margin={{ top: 0, right: 10, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 5]} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(value: number) => [value.toFixed(2), 'Média']}
                  labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName ?? label}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: 12 }}
                />
                <Bar dataKey="media" radius={[6, 6, 0, 0]}>
                  {departmentChartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar of competencies */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Radar de Competências</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis domain={[0, 5]} tick={{ fontSize: 9 }} />
                <Radar
                  name="Média"
                  dataKey="A"
                  stroke="#0B7A4B"
                  fill="#0B7A4B"
                  fillOpacity={0.3}
                  dot={{ fill: '#0B7A4B', r: 3 }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trend line + distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Evolution line */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-endiama-green" />
              Evolução do Desempenho Global (2024)
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={monthlyEvolutionData} margin={{ top: 5, right: 20, bottom: 0, left: -10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[3, 5]} tick={{ fontSize: 12 }} />
                <Tooltip
                  formatter={(v: number) => [v.toFixed(2), 'Pontuação']}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', fontSize: 12 }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#0B7A4B"
                  strokeWidth={3}
                  dot={{ fill: '#0B7A4B', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Distribution */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4">Distribuição de Classificações</h3>
            <div className="space-y-3">
              {distributionData.map(item => (
                <div key={item.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{item.name}</span>
                    <span className="font-bold" style={{ color: item.color }}>{item.value}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full"
                      style={{
                        width: `${(item.value / mockPerformanceResults.length) * 100}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Total avaliados</span>
                <span className="font-bold text-gray-900">{mockPerformanceResults.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rankings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top performers */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Award size={18} className="text-yellow-500" />
              Top Talentos
            </h3>
            <div className="space-y-3">
              {topPerformers.map((p, i) => (
                <div key={p.userId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className={clsx(
                    'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0',
                    i === 0 ? 'bg-yellow-100 text-yellow-700' :
                      i === 1 ? 'bg-gray-100 text-gray-600' :
                        i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-500'
                  )}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.userName}</p>
                    <p className="text-xs text-gray-500 truncate">{p.position}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <ScoreRing score={p.finalScore} size={44} strokeWidth={5} />
                    {p.aiAnalysis && (
                      <span className={clsx('text-xs font-medium px-2 py-0.5 rounded-full', talentConfig[p.aiAnalysis.talentClassification].color)}>
                        {talentConfig[p.aiAnalysis.talentClassification].label}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Needs attention */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
              <AlertTriangle size={18} className="text-orange-500" />
              A Requerem Atenção
            </h3>
            <div className="space-y-3">
              {lowPerformers.map(p => (
                <div key={p.userId} className="flex items-center gap-3 p-3 rounded-xl border border-orange-100 bg-orange-50">
                  <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center shrink-0">
                    <AlertTriangle size={14} className="text-orange-700" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{p.userName}</p>
                    <p className="text-xs text-gray-500 truncate">{p.department}</p>
                    {p.aiAnalysis && (
                      <p className="text-xs text-orange-700 mt-0.5 truncate">
                        Rec: {p.aiAnalysis.trainingRecommendations[0]}
                      </p>
                    )}
                  </div>
                  <ScoreRing score={p.finalScore} size={44} strokeWidth={5} />
                </div>
              ))}
            </div>

            {/* Department summary */}
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Departamentos por Média
              </p>
              <div className="grid grid-cols-2 gap-2">
                {mockDepartments.slice(0, 4).map(d => (
                  <div key={d.id} className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
                    <span className="text-xs text-gray-600 truncate">{d.name.split(' ')[0]}</span>
                    <span className={clsx(
                      'text-xs font-bold',
                      d.avgPerformance >= 4.3 ? 'text-green-600' :
                        d.avgPerformance >= 3.8 ? 'text-blue-600' : 'text-orange-600'
                    )}>
                      {d.avgPerformance.toFixed(1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
