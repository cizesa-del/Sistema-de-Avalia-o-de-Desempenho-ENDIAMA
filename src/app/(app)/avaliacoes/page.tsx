'use client'

import React, { useState } from 'react'
import {
  ClipboardList, Play, CheckCircle, Clock, Calendar,
  ChevronRight, Plus, Filter, Star, Send
} from 'lucide-react'
import Header from '@/components/Header'
import Badge from '@/components/ui/Badge'
import { mockCycles, mockCriteria, mockUsers } from '@/data/mockData'
import { useAuth } from '@/contexts/AuthContext'
import { EvaluationCycle } from '@/lib/types'
import clsx from 'clsx'

const cycleStatusConfig = {
  planeamento: { label: 'Em Planeamento', variant: 'neutral' as const, icon: Calendar },
  ativo: { label: 'Activo', variant: 'success' as const, icon: Play },
  encerrado: { label: 'Encerrado', variant: 'info' as const, icon: CheckCircle },
}

export default function AvaliacoesPage() {
  const { user } = useAuth()
  const [selectedCycle, setSelectedCycle] = useState<EvaluationCycle | null>(null)
  const [showEvalForm, setShowEvalForm] = useState(false)
  const [scores, setScores] = useState<Record<string, number>>({})
  const [comments, setComments] = useState<Record<string, string>>({})
  const [generalComment, setGeneralComment] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [selectedColaborador, setSelectedColaborador] = useState('')

  const subordinates = mockUsers.filter(u => u.managerId === user?.id)
  const colleagues = mockUsers.filter(u => u.id !== user?.id && u.department === user?.department && u.status === 'ativo').slice(0, 3)

  const canEvaluate = ['admin', 'rh', 'gestor', 'colaborador'].includes(user?.role ?? '')

  const handleScoreChange = (criteriaId: string, score: number) => {
    setScores(prev => ({ ...prev, [criteriaId]: score }))
  }

  const handleSubmit = () => {
    if (Object.keys(scores).length < mockCriteria.length) {
      alert('Por favor, avalie todos os critérios antes de submeter.')
      return
    }
    setSubmitted(true)
    setTimeout(() => {
      setShowEvalForm(false)
      setSubmitted(false)
      setScores({})
      setComments({})
      setGeneralComment('')
    }, 2000)
  }

  return (
    <div className="animate-fade-in">
      <Header title="Avaliações 360°" subtitle="Gestão e execução de ciclos de avaliação de desempenho" />

      <div className="p-6 space-y-6">
        {/* Cycles */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Calendar size={18} className="text-endiama-green" />
              Ciclos de Avaliação
            </h3>
            {(user?.role === 'admin' || user?.role === 'rh') && (
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}>
                <Plus size={15} />
                Novo Ciclo
              </button>
            )}
          </div>
          <div className="p-5 grid gap-4">
            {mockCycles.map(cycle => {
              const config = cycleStatusConfig[cycle.status]
              const Icon = config.icon
              const pct = Math.round((cycle.evaluationsCompleted / cycle.evaluationsTotal) * 100)
              const isSelected = selectedCycle?.id === cycle.id
              return (
                <div
                  key={cycle.id}
                  className={clsx(
                    'border-2 rounded-2xl p-5 cursor-pointer transition-all',
                    isSelected ? 'border-endiama-green bg-green-50' : 'border-gray-100 hover:border-gray-200'
                  )}
                  onClick={() => setSelectedCycle(isSelected ? null : cycle)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={clsx(
                        'p-2.5 rounded-xl',
                        cycle.status === 'ativo' ? 'bg-green-100 text-endiama-green' :
                          cycle.status === 'encerrado' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                      )}>
                        <Icon size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{cycle.name}</h4>
                        <p className="text-sm text-gray-500">{cycle.description}</p>
                      </div>
                    </div>
                    <Badge label={config.label} variant={config.variant} />
                  </div>
                  <div className="flex items-center gap-6 text-sm text-gray-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={13} />
                      {new Date(cycle.startDate).toLocaleDateString('pt-AO')} – {new Date(cycle.endDate).toLocaleDateString('pt-AO')}
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle size={13} className="text-green-500" />
                      {cycle.evaluationsCompleted}/{cycle.evaluationsTotal} avaliações
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${pct}%`,
                          background: cycle.status === 'ativo' ? 'linear-gradient(90deg, #0B7A4B, #0d9b5e)' : '#6b7280'
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-500 w-10 text-right">{pct}%</span>
                    {cycle.status === 'ativo' && canEvaluate && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setSelectedCycle(cycle); setShowEvalForm(true) }}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-white text-xs font-semibold"
                        style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
                      >
                        <ClipboardList size={13} />
                        Avaliar
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* My pending evaluations */}
        {user?.role !== 'admin' && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b">
              <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <Clock size={18} className="text-orange-500" />
                As Minhas Avaliações Pendentes
              </h3>
            </div>
            <div className="p-5 space-y-3">
              {/* Autoavaliação */}
              <div className="flex items-center gap-4 p-4 border border-yellow-200 bg-yellow-50 rounded-xl">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <Star size={16} className="text-yellow-600" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Autoavaliação – {mockCycles.find(c => c.status === 'ativo')?.name}</p>
                  <p className="text-xs text-gray-500">Pendente • Prazo: {mockCycles.find(c => c.status === 'ativo') ? new Date(mockCycles.find(c => c.status === 'ativo')!.endDate).toLocaleDateString('pt-AO') : ''}</p>
                </div>
                <button
                  onClick={() => setShowEvalForm(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold bg-yellow-500"
                >
                  Iniciar <ChevronRight size={12} />
                </button>
              </div>

              {/* Colleagues */}
              {colleagues.slice(0, 2).map(col => (
                <div key={col.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                    <span className="text-blue-700 font-bold text-xs">
                      {col.name.split(' ').slice(0, 2).map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{col.name}</p>
                    <p className="text-xs text-gray-500">Avaliação de Colega • Pendente</p>
                  </div>
                  <button
                    onClick={() => { setSelectedColaborador(col.id); setShowEvalForm(true) }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white text-xs font-semibold"
                    style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
                  >
                    Avaliar <ChevronRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Evaluation form modal */}
      {showEvalForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl w-full sm:max-w-2xl max-h-[90vh] flex flex-col">
            <div className="px-6 py-5 border-b flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Avaliação de Desempenho</h2>
                <p className="text-sm text-gray-500">{mockCycles.find(c => c.status === 'ativo')?.name}</p>
              </div>
              <button onClick={() => setShowEvalForm(false)} className="p-2 hover:bg-gray-100 rounded-xl text-gray-500">✕</button>
            </div>

            {submitted ? (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={40} className="text-endiama-green" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Avaliação Submetida!</h3>
                  <p className="text-gray-500">A sua avaliação foi registada com sucesso.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                  {/* Evaluated person selector */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Colaborador a Avaliar</label>
                    <select
                      value={selectedColaborador}
                      onChange={e => setSelectedColaborador(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-endiama-green"
                    >
                      <option value="">Autoavaliação (eu mesmo)</option>
                      {colleagues.map(c => (
                        <option key={c.id} value={c.id}>{c.name} – {c.position}</option>
                      ))}
                      {subordinates.map(c => (
                        <option key={c.id} value={c.id}>{c.name} – {c.position} (subordinado)</option>
                      ))}
                    </select>
                  </div>

                  {/* Criteria scoring */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-gray-900">Critérios de Avaliação</h4>
                    {mockCriteria.map(criterion => (
                      <div key={criterion.id} className="bg-gray-50 rounded-xl p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="font-semibold text-gray-900">{criterion.name}</p>
                            <p className="text-xs text-gray-500">{criterion.description}</p>
                          </div>
                          <span className="text-xs font-medium text-endiama-green bg-green-50 px-2 py-0.5 rounded-lg">
                            Peso: {criterion.weight}%
                          </span>
                        </div>
                        <div className="flex gap-2 mb-2">
                          {[1, 2, 3, 4, 5].map(score => (
                            <button
                              key={score}
                              onClick={() => handleScoreChange(criterion.id, score)}
                              className={clsx(
                                'flex-1 py-2 rounded-lg border-2 text-sm font-bold transition-all',
                                scores[criterion.id] === score
                                  ? 'border-endiama-green bg-endiama-green text-white'
                                  : 'border-gray-200 text-gray-500 hover:border-endiama-green hover:text-endiama-green'
                              )}
                            >
                              {score}
                            </button>
                          ))}
                        </div>
                        {scores[criterion.id] && (
                          <div className="flex gap-1 mb-2">
                            {Array.from({ length: scores[criterion.id] }).map((_, i) => (
                              <Star key={i} size={12} fill="#C8973A" className="text-yellow-500" />
                            ))}
                            <span className="text-xs text-gray-500 ml-1">
                              {scores[criterion.id] === 1 ? 'Muito Baixo' : scores[criterion.id] === 2 ? 'Baixo' : scores[criterion.id] === 3 ? 'Médio' : scores[criterion.id] === 4 ? 'Alto' : 'Excelente'}
                            </span>
                          </div>
                        )}
                        <textarea
                          placeholder="Comentário sobre este critério (opcional)"
                          value={comments[criterion.id] ?? ''}
                          onChange={e => setComments(prev => ({ ...prev, [criterion.id]: e.target.value }))}
                          className="w-full text-xs border border-gray-200 rounded-lg p-2 resize-none h-12 outline-none focus:border-endiama-green bg-white"
                        />
                      </div>
                    ))}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Comentário Geral</label>
                    <textarea
                      placeholder="Escreva aqui o seu comentário geral..."
                      value={generalComment}
                      onChange={e => setGeneralComment(e.target.value)}
                      className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none h-20 outline-none focus:border-endiama-green"
                    />
                  </div>
                </div>

                <div className="px-6 py-4 border-t shrink-0 flex gap-3">
                  <button
                    onClick={() => setShowEvalForm(false)}
                    className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={handleSubmit}
                    className="flex-1 py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
                  >
                    <Send size={15} />
                    Submeter Avaliação
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
