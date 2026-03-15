'use client'

import React, { useState } from 'react'
import { FileText, Plus, ChevronDown, ChevronUp, Star, Info, Trash2 } from 'lucide-react'
import Header from '@/components/Header'
import Badge from '@/components/ui/Badge'
import { mockCriteria } from '@/data/mockData'
import { EvaluationCriteria } from '@/lib/types'
import clsx from 'clsx'

const categoryColors: Record<string, string> = {
  Técnica: 'bg-blue-100 text-blue-700',
  Desempenho: 'bg-green-100 text-green-700',
  Comportamental: 'bg-purple-100 text-purple-700',
  Liderança: 'bg-red-100 text-red-700',
  Valores: 'bg-yellow-100 text-yellow-700',
  Inovação: 'bg-orange-100 text-orange-700',
}

export default function FormulariosPage() {
  const [criteria, setCriteria] = useState<EvaluationCriteria[]>(mockCriteria)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [showPreview, setShowPreview] = useState(false)

  const totalWeight = criteria.reduce((s, c) => s + c.weight, 0)

  return (
    <div className="animate-fade-in">
      <Header title="Formulários de Avaliação" subtitle="Gestão dos critérios e formulários de avaliação 360°" />

      <div className="p-6 space-y-6">
        {/* Weight overview */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Info size={18} className="text-endiama-green" />
              Distribuição de Pesos dos Critérios
            </h3>
            <span className={clsx(
              'text-sm font-bold px-3 py-1 rounded-full',
              totalWeight === 100 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            )}>
              Total: {totalWeight}%
            </span>
          </div>
          <div className="flex rounded-xl overflow-hidden h-6">
            {criteria.map((c, i) => {
              const colors = ['#0B7A4B', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#059669', '#0891b2']
              return (
                <div
                  key={c.id}
                  style={{ width: `${c.weight}%`, backgroundColor: colors[i % colors.length] }}
                  className="flex items-center justify-center text-white text-xs font-medium"
                  title={`${c.name}: ${c.weight}%`}
                >
                  {c.weight >= 10 ? `${c.weight}%` : ''}
                </div>
              )
            })}
          </div>
          <div className="flex flex-wrap gap-3 mt-3">
            {criteria.map((c, i) => {
              const colors = ['#0B7A4B', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#059669', '#0891b2']
              return (
                <div key={c.id} className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors[i % colors.length] }} />
                  {c.name}
                </div>
              )
            })}
          </div>
        </div>

        {/* Evaluator weights */}
        <div className="grid grid-cols-5 gap-3">
          {[
            { type: 'Autoavaliação', pct: 10, color: 'bg-purple-500' },
            { type: 'Gestor', pct: 40, color: 'bg-endiama-green' },
            { type: 'Colegas', pct: 25, color: 'bg-blue-500' },
            { type: 'Subordinados', pct: 15, color: 'bg-orange-500' },
            { type: 'RH', pct: 10, color: 'bg-red-500' },
          ].map(({ type, pct, color }) => (
            <div key={type} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
              <div className={clsx('w-12 h-12 rounded-xl mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg', color)}>
                {pct}%
              </div>
              <p className="text-xs font-semibold text-gray-700">{type}</p>
            </div>
          ))}
        </div>

        {/* Criteria list + actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h3 className="font-bold text-gray-900">Critérios de Avaliação ({criteria.length})</h3>
            <div className="flex gap-2">
              <button
                onClick={() => setShowPreview(!showPreview)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-endiama-green text-endiama-green text-sm font-medium hover:bg-green-50 transition-colors"
              >
                <FileText size={15} />
                {showPreview ? 'Ocultar' : 'Pré-visualizar'} Formulário
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-medium"
                style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}>
                <Plus size={15} />
                Novo Critério
              </button>
            </div>
          </div>

          <div className="divide-y divide-gray-50">
            {criteria.map((criterion) => (
              <div key={criterion.id} className="hover:bg-gray-50 transition-colors">
                <div
                  className="px-5 py-4 flex items-center gap-4 cursor-pointer"
                  onClick={() => setExpanded(expanded === criterion.id ? null : criterion.id)}
                >
                  <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 font-bold text-sm shrink-0">
                    {criterion.id}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="font-semibold text-gray-900">{criterion.name}</p>
                      <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', categoryColors[criterion.category] ?? 'bg-gray-100 text-gray-600')}>
                        {criterion.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{criterion.description}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-endiama-green bg-green-50 px-3 py-1 rounded-lg">
                      Peso: {criterion.weight}%
                    </span>
                    {expanded === criterion.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                  </div>
                </div>

                {expanded === criterion.id && (
                  <div className="px-5 pb-4 ml-13">
                    <div className="bg-gray-50 rounded-xl p-4 ml-13">
                      <p className="text-sm text-gray-700 mb-4">{criterion.description}</p>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Escala de Pontuação</p>
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map(score => (
                            <div key={score} className="flex-1 text-center">
                              <div className="flex items-center justify-center gap-1 mb-1">
                                {Array.from({ length: score }).map((_, i) => (
                                  <Star key={i} size={12} fill="#C8973A" className="text-yellow-500" />
                                ))}
                              </div>
                              <div className="bg-white border rounded-lg py-2 text-xs font-bold text-gray-700">{score}</div>
                              <p className="text-xs text-gray-400 mt-1">
                                {score === 1 ? 'Muito Baixo' : score === 2 ? 'Baixo' : score === 3 ? 'Médio' : score === 4 ? 'Alto' : 'Excelente'}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form preview */}
        {showPreview && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-endiama-green px-6 py-4">
              <p className="text-white font-bold text-lg">ENDIAMA – Formulário de Avaliação de Desempenho 360°</p>
              <p className="text-green-200 text-sm">Pré-visualização do formulário de avaliação</p>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Nome do Avaliado', placeholder: 'Nome completo' },
                  { label: 'Tipo de Avaliador', placeholder: 'Gestor / Colega / Autoavaliação' },
                  { label: 'Departamento', placeholder: 'Departamento' },
                  { label: 'Data da Avaliação', placeholder: new Date().toLocaleDateString('pt-AO') },
                ].map(({ label, placeholder }) => (
                  <div key={label}>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">{label}</label>
                    <div className="border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-gray-400 bg-gray-50">{placeholder}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-gray-900">Critérios de Avaliação</h4>
                {criteria.map(c => (
                  <div key={c.id} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-semibold text-gray-900">{c.name}</p>
                        <p className="text-xs text-gray-500">{c.description}</p>
                      </div>
                      <span className="text-xs text-gray-400">Peso: {c.weight}%</span>
                    </div>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} className="flex-1 py-2 rounded-lg border-2 border-gray-200 text-sm font-bold text-gray-500 hover:border-endiama-green hover:text-endiama-green hover:bg-green-50 transition-all">
                          {s}
                        </button>
                      ))}
                    </div>
                    <textarea
                      placeholder="Comentário sobre este critério (opcional)"
                      className="mt-2 w-full text-xs border border-gray-100 rounded-lg p-2 resize-none h-14 outline-none focus:border-endiama-green bg-gray-50"
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Comentário Geral</label>
                <textarea
                  placeholder="Escreva aqui o seu comentário geral sobre o colaborador avaliado..."
                  className="w-full border border-gray-200 rounded-xl p-3 text-sm resize-none h-24 outline-none focus:border-endiama-green"
                />
              </div>

              <button className="w-full py-3 rounded-xl text-white font-semibold text-sm"
                style={{ background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}>
                Submeter Avaliação
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
