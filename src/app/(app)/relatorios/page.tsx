'use client'

import React, { useState } from 'react'
import {
  BarChart3, Download, FileText, Filter, Award, AlertTriangle,
  Brain, Star, TrendingUp, TrendingDown, ChevronDown, ChevronUp,
  Sparkles, Target, BookOpen, Lightbulb
} from 'lucide-react'
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts'
import Header from '@/components/Header'
import Badge from '@/components/ui/Badge'
import ScoreRing from '@/components/ui/ScoreRing'
import { mockPerformanceResults, mockDepartments } from '@/data/mockData'
import { PerformanceResult } from '@/lib/types'
import clsx from 'clsx'

const classificationConfig = {
  excelente: { label: 'Excelente', cls: 'bg-green-100 text-green-700', color: '#0B7A4B' },
  bom: { label: 'Bom', cls: 'bg-blue-100 text-blue-700', color: '#2563eb' },
  satisfatorio: { label: 'Satisfatório', cls: 'bg-yellow-100 text-yellow-700', color: '#d97706' },
  insatisfatorio: { label: 'Insatisfatório', cls: 'bg-red-100 text-red-700', color: '#dc2626' },
}

const talentConfig = {
  alto_potencial: { label: '⭐ Alto Potencial', cls: 'bg-yellow-50 text-yellow-800 border border-yellow-200' },
  solido: { label: '✓ Sólido', cls: 'bg-green-50 text-green-800 border border-green-200' },
  a_desenvolver: { label: '↗ A Desenvolver', cls: 'bg-blue-50 text-blue-800 border border-blue-200' },
  critico: { label: '⚠ Crítico', cls: 'bg-red-50 text-red-800 border border-red-200' },
}

export default function RelatoriosPage() {
  const [selectedResult, setSelectedResult] = useState<PerformanceResult | null>(null)
  const [deptFilter, setDeptFilter] = useState('')
  const [view, setView] = useState<'ranking' | 'individual' | 'departamento' | 'ia'>('ranking')

  const filtered = mockPerformanceResults.filter(r =>
    !deptFilter || r.department === deptFilter
  )
  const sorted = [...filtered].sort((a, b) => b.finalScore - a.finalScore)
  const topTalents = sorted.filter(r => r.aiAnalysis?.talentClassification === 'alto_potencial')
  const lowPerformers = sorted.filter(r => r.classification === 'satisfatorio' || r.classification === 'insatisfatorio')

  const handleExportPDF = () => {
    alert('Exportação de PDF iniciada. O relatório será gerado e transferido.')
  }

  const handleExportExcel = () => {
    alert('Exportação de Excel iniciada. O ficheiro será transferido em breve.')
  }

  return (
    <div className="animate-fade-in">
      <Header title="Relatórios e Análise" subtitle="Análise de desempenho com inteligência analítica" />

      <div className="p-6 space-y-6">
        {/* Controls */}
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
            {[
              { key: 'ranking', label: 'Ranking' },
              { key: 'individual', label: 'Individual' },
              { key: 'departamento', label: 'Departamento' },
              { key: 'ia', label: '🤖 IA & Talentos' },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setView(tab.key as typeof view)}
                className={clsx(
                  'px-4 py-2.5 text-sm font-medium transition-colors',
                  view === tab.key
                    ? 'bg-endiama-green text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <select
            value={deptFilter}
            onChange={e => setDeptFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-xl px-3 py-2.5 outline-none focus:border-endiama-green bg-white shadow-sm"
          >
            <option value="">Todos os Departamentos</option>
            {mockDepartments.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
          </select>
          <div className="ml-auto flex gap-2">
            <button
              onClick={handleExportPDF}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition-colors"
            >
              <Download size={15} />
              Exportar PDF
            </button>
            <button
              onClick={handleExportExcel}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-green-200 text-green-700 text-sm font-medium hover:bg-green-50 transition-colors"
            >
              <Download size={15} />
              Exportar Excel
            </button>
          </div>
        </div>

        {/* RANKING VIEW */}
        {view === 'ranking' && (
          <div className="space-y-4">
            {/* Top performers podium */}
            {sorted.length >= 3 && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Award size={18} className="text-yellow-500" />
                  Pódio de Desempenho
                </h3>
                <div className="flex items-end justify-center gap-4">
                  {/* 2nd */}
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center mb-2">
                      <span className="font-bold text-gray-600 text-sm">
                        {sorted[1].userName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-700 text-center w-24 truncate">{sorted[1].userName.split(' ').slice(-1)[0]}</p>
                    <p className="text-xs text-gray-400">{sorted[1].finalScore.toFixed(2)}</p>
                    <div className="w-20 h-16 bg-gray-100 rounded-t-lg flex items-center justify-center mt-2">
                      <span className="text-2xl font-black text-gray-400">2°</span>
                    </div>
                  </div>
                  {/* 1st */}
                  <div className="flex flex-col items-center">
                    <div className="text-2xl mb-1">🏆</div>
                    <div className="w-16 h-16 rounded-full bg-yellow-100 flex items-center justify-center mb-2 ring-4 ring-yellow-400">
                      <span className="font-bold text-yellow-800 text-base">
                        {sorted[0].userName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-gray-900 text-center w-28 truncate">{sorted[0].userName.split(' ').slice(-1)[0]}</p>
                    <p className="text-sm font-bold text-yellow-600">{sorted[0].finalScore.toFixed(2)}</p>
                    <div className="w-20 h-24 bg-yellow-50 border-2 border-yellow-200 rounded-t-lg flex items-center justify-center mt-2">
                      <span className="text-3xl font-black text-yellow-500">1°</span>
                    </div>
                  </div>
                  {/* 3rd */}
                  <div className="flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-2">
                      <span className="font-bold text-orange-700 text-sm">
                        {sorted[2].userName.split(' ').map(n => n[0]).slice(0, 2).join('')}
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-gray-700 text-center w-24 truncate">{sorted[2].userName.split(' ').slice(-1)[0]}</p>
                    <p className="text-xs text-gray-400">{sorted[2].finalScore.toFixed(2)}</p>
                    <div className="w-20 h-12 bg-orange-50 rounded-t-lg flex items-center justify-center mt-2">
                      <span className="text-2xl font-black text-orange-400">3°</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Full ranking table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-5 py-4 border-b">
                <h3 className="font-bold text-gray-900">Ranking Completo de Colaboradores</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      <th className="px-5 py-3 text-left w-12">Pos.</th>
                      <th className="px-5 py-3 text-left">Colaborador</th>
                      <th className="px-5 py-3 text-left">Departamento</th>
                      <th className="px-5 py-3 text-center">Nota Final</th>
                      <th className="px-5 py-3 text-left">Classificação</th>
                      <th className="px-5 py-3 text-left">Acções</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {sorted.map((result, i) => {
                      const conf = classificationConfig[result.classification]
                      return (
                        <tr key={result.userId} className="hover:bg-gray-50 transition-colors">
                          <td className="px-5 py-4">
                            <div className={clsx(
                              'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                              i === 0 ? 'bg-yellow-100 text-yellow-700' :
                                i === 1 ? 'bg-gray-200 text-gray-600' :
                                  i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-500'
                            )}>
                              {i + 1}
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-endiama-green flex items-center justify-center shrink-0">
                                <span className="text-white font-bold text-xs">
                                  {result.userName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-gray-900">{result.userName}</p>
                                <p className="text-xs text-gray-400">{result.position}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-4 text-sm text-gray-600">{result.department}</td>
                          <td className="px-5 py-4">
                            <div className="flex justify-center">
                              <ScoreRing score={result.finalScore} size={48} strokeWidth={5} />
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className={clsx('text-xs font-semibold px-2.5 py-1 rounded-full', conf.cls)}>
                              {conf.label}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <button
                              onClick={() => { setSelectedResult(result); setView('individual') }}
                              className="text-xs text-endiama-green hover:underline font-medium flex items-center gap-1"
                            >
                              Ver detalhe <ChevronDown size={12} />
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
        )}

        {/* INDIVIDUAL VIEW */}
        {view === 'individual' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <select
                value={selectedResult?.userId ?? ''}
                onChange={e => setSelectedResult(mockPerformanceResults.find(r => r.userId === e.target.value) ?? null)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-endiama-green"
              >
                <option value="">Seleccione um colaborador...</option>
                {mockPerformanceResults.map(r => (
                  <option key={r.userId} value={r.userId}>{r.userName} – {r.department}</option>
                ))}
              </select>
            </div>

            {selectedResult && (
              <>
                {/* Profile header */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-start gap-5 flex-wrap">
                    <div className="w-20 h-20 rounded-2xl bg-endiama-green flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">
                        {selectedResult.userName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-gray-900">{selectedResult.userName}</h2>
                      <p className="text-gray-500">{selectedResult.position} · {selectedResult.department}</p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        <span className={clsx('text-xs font-semibold px-2.5 py-1 rounded-full', classificationConfig[selectedResult.classification].cls)}>
                          {classificationConfig[selectedResult.classification].label}
                        </span>
                        {selectedResult.aiAnalysis && (
                          <span className={clsx('text-xs font-semibold px-2.5 py-1 rounded-full', talentConfig[selectedResult.aiAnalysis.talentClassification].cls)}>
                            {talentConfig[selectedResult.aiAnalysis.talentClassification].label}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-4 flex-wrap">
                      {[
                        { label: 'Nota Final', value: selectedResult.finalScore.toFixed(2) },
                        { label: 'Auto-aval.', value: selectedResult.scores.autoavaliacao.toFixed(1) },
                        { label: 'Gestor', value: selectedResult.scores.gestor.toFixed(1) },
                        { label: 'Colegas', value: selectedResult.scores.colegas.toFixed(1) },
                        { label: 'RH', value: selectedResult.scores.rh.toFixed(1) },
                      ].map(({ label, value }) => (
                        <div key={label} className="text-center bg-gray-50 rounded-xl px-4 py-2.5">
                          <p className="text-xs text-gray-400">{label}</p>
                          <p className="text-lg font-bold text-gray-900">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-4">Radar de Competências</h4>
                    <ResponsiveContainer width="100%" height={240}>
                      <RadarChart data={selectedResult.criteriaScores.map(c => ({ subject: c.criteriaName.split(' ')[0], A: c.avgScore }))}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                        <PolarRadiusAxis domain={[0, 5]} tick={{ fontSize: 9 }} />
                        <Radar dataKey="A" stroke="#0B7A4B" fill="#0B7A4B" fillOpacity={0.3} dot={{ fill: '#0B7A4B', r: 4 }} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                    <h4 className="font-bold text-gray-900 mb-4">Pontuação por Critério</h4>
                    <ResponsiveContainer width="100%" height={240}>
                      <BarChart
                        data={selectedResult.criteriaScores.map(c => ({ name: c.criteriaName.split(' ')[0], score: c.avgScore }))}
                        margin={{ top: 0, right: 10, bottom: 0, left: -20 }}
                        layout="vertical"
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
                        <XAxis type="number" domain={[0, 5]} tick={{ fontSize: 11 }} />
                        <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} width={80} />
                        <Tooltip formatter={(v: number) => [v.toFixed(2), 'Pontuação']} contentStyle={{ borderRadius: '12px', fontSize: 12 }} />
                        <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                          {selectedResult.criteriaScores.map((c, i) => (
                            <Cell key={i} fill={c.avgScore >= 4 ? '#0B7A4B' : c.avgScore >= 3 ? '#2563eb' : '#d97706'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* AI Analysis */}
                {selectedResult.aiAnalysis && (
                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles size={20} className="text-yellow-400" />
                      <h4 className="font-bold text-lg">Análise de Inteligência Artificial</h4>
                      <span className="text-xs bg-yellow-400/20 text-yellow-300 px-2 py-0.5 rounded-full border border-yellow-400/30">ENDIAMA AI</span>
                    </div>
                    <p className="text-slate-300 text-sm mb-5 leading-relaxed">{selectedResult.aiAnalysis.summary}</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/10 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Star size={14} className="text-yellow-400" />
                          <p className="text-xs font-bold text-yellow-400 uppercase tracking-wide">Pontos Fortes</p>
                        </div>
                        <ul className="space-y-1">
                          {selectedResult.aiAnalysis.strengths.map((s, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-green-400 mt-0.5">✓</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-white/10 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Target size={14} className="text-blue-400" />
                          <p className="text-xs font-bold text-blue-400 uppercase tracking-wide">A Melhorar</p>
                        </div>
                        <ul className="space-y-1">
                          {selectedResult.aiAnalysis.improvements.map((s, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-blue-400 mt-0.5">→</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-white/10 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <BookOpen size={14} className="text-purple-400" />
                          <p className="text-xs font-bold text-purple-400 uppercase tracking-wide">Formação Recomendada</p>
                        </div>
                        <ul className="space-y-1">
                          {selectedResult.aiAnalysis.trainingRecommendations.map((s, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-1.5">
                              <span className="text-purple-400 mt-0.5">📚</span> {s}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* DEPARTMENT VIEW */}
        {view === 'departamento' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {mockDepartments.map((dept, i) => {
              const deptResults = mockPerformanceResults.filter(r => r.department === dept.name)
              return (
                <div key={dept.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-gray-900">{dept.name}</h4>
                    <ScoreRing score={dept.avgPerformance} size={52} strokeWidth={6} />
                  </div>
                  <div className="space-y-2">
                    {deptResults.map(r => (
                      <div key={r.userId} className="flex items-center gap-3 bg-gray-50 rounded-xl px-3 py-2">
                        <div className="w-7 h-7 rounded-full bg-endiama-green flex items-center justify-center shrink-0">
                          <span className="text-white text-xs font-bold">
                            {r.userName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{r.userName}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-gray-200 rounded-full h-1.5">
                            <div
                              className="h-1.5 rounded-full bg-endiama-green"
                              style={{ width: `${(r.finalScore / 5) * 100}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-gray-700 w-8 text-right">{r.finalScore.toFixed(1)}</span>
                        </div>
                      </div>
                    ))}
                    {deptResults.length === 0 && (
                      <p className="text-sm text-gray-400 text-center py-3">Sem resultados disponíveis</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* AI & TALENTS VIEW */}
        {view === 'ia' && (
          <div className="space-y-6">
            {/* AI summary banner */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-yellow-400/20 rounded-xl">
                  <Brain size={22} className="text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold">ENDIAMA Intelligence</h3>
                  <p className="text-slate-400 text-sm">Análise inteligente do desempenho organizacional</p>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
                {[
                  { label: 'Alto Potencial', value: mockPerformanceResults.filter(r => r.aiAnalysis?.talentClassification === 'alto_potencial').length, color: 'text-yellow-400' },
                  { label: 'Sólidos', value: mockPerformanceResults.filter(r => r.aiAnalysis?.talentClassification === 'solido').length, color: 'text-green-400' },
                  { label: 'A Desenvolver', value: mockPerformanceResults.filter(r => r.aiAnalysis?.talentClassification === 'a_desenvolver').length, color: 'text-blue-400' },
                  { label: 'Críticos', value: mockPerformanceResults.filter(r => r.aiAnalysis?.talentClassification === 'critico').length, color: 'text-red-400' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="bg-white/10 rounded-xl p-3 text-center">
                    <p className={clsx('text-2xl font-bold', color)}>{value}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Top talents */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="px-5 py-4 border-b flex items-center gap-2">
                <Award size={18} className="text-yellow-500" />
                <h3 className="font-bold text-gray-900">Colaboradores de Alto Potencial</h3>
              </div>
              <div className="p-5 space-y-3">
                {topTalents.map(r => (
                  <div key={r.userId} className="bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-100 rounded-2xl p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center shrink-0">
                        <span className="font-bold text-yellow-800">
                          {r.userName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-gray-900">{r.userName}</p>
                          <span className={clsx('text-xs px-2 py-0.5 rounded-full', talentConfig.alto_potencial.cls)}>
                            {talentConfig.alto_potencial.label}
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{r.position} · {r.department}</p>
                        {r.aiAnalysis && (
                          <p className="text-xs text-gray-600 line-clamp-2">{r.aiAnalysis.summary}</p>
                        )}
                      </div>
                      <ScoreRing score={r.finalScore} size={52} strokeWidth={6} />
                    </div>
                    {r.aiAnalysis && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {r.aiAnalysis.strengths.slice(0, 2).map((s, i) => (
                          <span key={i} className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
                            ✓ {s.split(' ').slice(0, 3).join(' ')}
                          </span>
                        ))}
                        {r.aiAnalysis.trainingRecommendations.slice(0, 1).map((t, i) => (
                          <span key={i} className="text-xs bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                            📚 {t.split(' ').slice(0, 3).join(' ')}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Needs development */}
            {lowPerformers.length > 0 && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="px-5 py-4 border-b flex items-center gap-2">
                  <AlertTriangle size={18} className="text-orange-500" />
                  <h3 className="font-bold text-gray-900">A Requerem Plano de Desenvolvimento</h3>
                </div>
                <div className="p-5 space-y-3">
                  {lowPerformers.map(r => (
                    <div key={r.userId} className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
                          <span className="font-bold text-orange-700">
                            {r.userName.split(' ').slice(0, 2).map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 mb-0.5">{r.userName}</p>
                          <p className="text-sm text-gray-500 mb-2">{r.position}</p>
                          {r.aiAnalysis && (
                            <div className="space-y-1">
                              {r.aiAnalysis.improvements.slice(0, 2).map((imp, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-xs text-gray-600">
                                  <TrendingUp size={12} className="text-orange-500 shrink-0" />
                                  {imp}
                                </div>
                              ))}
                              {r.aiAnalysis.trainingRecommendations.slice(0, 1).map((t, i) => (
                                <div key={i} className="flex items-center gap-1.5 text-xs text-purple-700">
                                  <BookOpen size={12} className="shrink-0" />
                                  Rec: {t}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                        <ScoreRing score={r.finalScore} size={52} strokeWidth={6} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
