'use client'

import React, { useState } from 'react'
import { Building2, Plus, Users, TrendingUp, Eye } from 'lucide-react'
import Header from '@/components/Header'
import ScoreRing from '@/components/ui/ScoreRing'
import { mockDepartments } from '@/data/mockData'
import { Department } from '@/lib/types'
import clsx from 'clsx'

const DEPT_COLORS = ['#0B7A4B', '#2563eb', '#d97706', '#7c3aed', '#dc2626', '#059669']

export default function DepartamentosPage() {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null)

  const sortedDepts = [...mockDepartments].sort((a, b) => b.avgPerformance - a.avgPerformance)

  const getPerformanceVariant = (score: number) => {
    if (score >= 4.5) return { label: 'Excelente', cls: 'bg-green-100 text-green-700' }
    if (score >= 4.0) return { label: 'Bom', cls: 'bg-blue-100 text-blue-700' }
    if (score >= 3.5) return { label: 'Satisfatório', cls: 'bg-yellow-100 text-yellow-700' }
    return { label: 'Insatisfatório', cls: 'bg-red-100 text-red-700' }
  }

  return (
    <div className="animate-fade-in">
      <Header title="Departamentos" subtitle="Gestão e desempenho por departamento" />

      <div className="p-6 space-y-6">
        {/* Overview */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-green-50 text-endiama-green">
              <Building2 size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold">{mockDepartments.length}</p>
              <p className="text-sm text-gray-500">Total de Departamentos</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Users size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold">{mockDepartments.reduce((s, d) => s + d.collaboratorsCount, 0)}</p>
              <p className="text-sm text-gray-500">Total Colaboradores</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-yellow-50 text-yellow-600">
              <TrendingUp size={22} />
            </div>
            <div>
              <p className="text-2xl font-bold">
                {(mockDepartments.reduce((s, d) => s + d.avgPerformance, 0) / mockDepartments.length).toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">Média Global</p>
            </div>
          </div>
        </div>

        {/* Ranking bar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">Ranking de Desempenho por Departamento</h3>
          <div className="space-y-3">
            {sortedDepts.map((dept, i) => {
              const pct = (dept.avgPerformance / 5) * 100
              return (
                <div key={dept.id} className="flex items-center gap-4">
                  <div className={clsx(
                    'w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    i === 0 ? 'bg-yellow-100 text-yellow-700' :
                      i === 1 ? 'bg-gray-200 text-gray-600' :
                        i === 2 ? 'bg-orange-100 text-orange-700' : 'bg-gray-50 text-gray-400'
                  )}>
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-semibold text-gray-900">{dept.name}</span>
                      <span className="font-bold" style={{ color: DEPT_COLORS[i % DEPT_COLORS.length] }}>
                        {dept.avgPerformance.toFixed(1)}/5.0
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2.5">
                      <div
                        className="h-2.5 rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, backgroundColor: DEPT_COLORS[i % DEPT_COLORS.length] }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Department cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {mockDepartments.map((dept, i) => {
            const perf = getPerformanceVariant(dept.avgPerformance)
            return (
              <div
                key={dept.id}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-endiama-green/30 transition-all cursor-pointer"
                onClick={() => setSelectedDept(dept)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${DEPT_COLORS[i % DEPT_COLORS.length]}18` }}
                  >
                    <Building2 size={22} style={{ color: DEPT_COLORS[i % DEPT_COLORS.length] }} />
                  </div>
                  <span className={clsx('text-xs font-semibold px-2.5 py-1 rounded-full', perf.cls)}>
                    {perf.label}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 mb-1">{dept.name}</h4>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">{dept.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Gestor</p>
                    <p className="text-sm font-medium text-gray-700">{dept.managerName.split(' ').slice(-2).join(' ')}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">Colaboradores</p>
                    <p className="text-sm font-medium text-gray-700">{dept.collaboratorsCount}</p>
                  </div>
                  <ScoreRing score={dept.avgPerformance} size={52} strokeWidth={6} />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detail modal */}
      {selectedDept && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md">
            <div className="p-6 border-b flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-endiama-green/10 flex items-center justify-center">
                <Building2 size={26} className="text-endiama-green" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900">{selectedDept.name}</h2>
                <p className="text-gray-500 text-sm">{selectedDept.description}</p>
              </div>
              <button onClick={() => setSelectedDept(null)} className="p-2 hover:bg-gray-100 rounded-xl text-gray-500">✕</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex justify-center">
                <ScoreRing score={selectedDept.avgPerformance} size={100} strokeWidth={10} label="Média de Desempenho" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Gestor', value: selectedDept.managerName },
                  { label: 'Colaboradores', value: selectedDept.collaboratorsCount },
                  { label: 'Média Global', value: `${selectedDept.avgPerformance.toFixed(2)}/5.00` },
                  { label: 'Classificação', value: getPerformanceVariant(selectedDept.avgPerformance).label },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-gray-50 rounded-xl p-3">
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    <p className="text-sm font-semibold text-gray-900">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 pb-6">
              <button
                onClick={() => setSelectedDept(null)}
                className="w-full py-2.5 rounded-xl bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
