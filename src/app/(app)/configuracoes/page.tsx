'use client'

import React, { useState } from 'react'
import {
  Settings, Bell, Shield, Database, Palette, Users,
  Save, RefreshCw, ChevronRight, ToggleLeft, ToggleRight,
  Mail, Clock, Download, Upload, Lock, Eye
} from 'lucide-react'
import Header from '@/components/Header'
import clsx from 'clsx'

interface ToggleProps {
  enabled: boolean
  onToggle: () => void
}

function Toggle({ enabled, onToggle }: ToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={clsx(
        'relative w-12 h-6 rounded-full transition-colors duration-200',
        enabled ? 'bg-endiama-green' : 'bg-gray-300'
      )}
    >
      <span className={clsx(
        'absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200',
        enabled ? 'translate-x-6' : 'translate-x-0.5'
      )} />
    </button>
  )
}

export default function ConfiguracoesPage() {
  const [notifications, setNotifications] = useState({
    cycleStart: true,
    cyclePending: true,
    cycleEnd: true,
    emailAlerts: true,
    weeklyDigest: false,
  })

  const [privacy, setPrivacy] = useState({
    anonymousEval: true,
    showRankings: true,
    visibleToManagers: true,
  })

  const [weights, setWeights] = useState({
    autoavaliacao: 10,
    gestor: 40,
    colegas: 25,
    subordinados: 15,
    rh: 10,
  })

  const [saved, setSaved] = useState(false)

  const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="animate-fade-in">
      <Header title="Configurações do Sistema" subtitle="Gestão das configurações globais do ENDIAMA 360°" />

      <div className="p-6 space-y-6">
        {/* System info banner */}
        <div className="bg-endiama-green text-white rounded-2xl p-5 flex items-center justify-between">
          <div>
            <p className="font-bold text-lg">ENDIAMA – Sistema de Avaliação 360°</p>
            <p className="text-green-200 text-sm">Versão 2.1.0 · Última actualização: 15/03/2025</p>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2 text-center">
            <p className="text-xs text-green-200">Estado do Sistema</p>
            <p className="font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 bg-green-300 rounded-full" />
              Operacional
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Notifications */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center gap-2">
              <Bell size={18} className="text-endiama-green" />
              <h3 className="font-bold text-gray-900">Notificações e Alertas</h3>
            </div>
            <div className="p-5 space-y-4">
              {[
                { key: 'cycleStart', label: 'Início de Ciclo', desc: 'Notificar quando um ciclo de avaliação inicia' },
                { key: 'cyclePending', label: 'Avaliações Pendentes', desc: 'Alertas para avaliações não concluídas' },
                { key: 'cycleEnd', label: 'Fim de Ciclo', desc: 'Notificação quando um ciclo é encerrado' },
                { key: 'emailAlerts', label: 'Alertas por Email', desc: 'Receber notificações via email institucional' },
                { key: 'weeklyDigest', label: 'Resumo Semanal', desc: 'Relatório semanal de desempenho' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                  <Toggle
                    enabled={notifications[key as keyof typeof notifications]}
                    onToggle={() => setNotifications(prev => ({ ...prev, [key]: !prev[key as keyof typeof notifications] }))}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center gap-2">
              <Shield size={18} className="text-endiama-green" />
              <h3 className="font-bold text-gray-900">Privacidade e Segurança</h3>
            </div>
            <div className="p-5 space-y-4">
              {[
                { key: 'anonymousEval', label: 'Avaliações Anónimas', desc: 'Ocultar identidade dos avaliadores de colegas' },
                { key: 'showRankings', label: 'Rankings Visíveis', desc: 'Mostrar ranking a colaboradores' },
                { key: 'visibleToManagers', label: 'Visível a Gestores', desc: 'Gestores podem ver resultados da equipa' },
              ].map(({ key, label, desc }) => (
                <div key={key} className="flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                  <Toggle
                    enabled={privacy[key as keyof typeof privacy]}
                    onToggle={() => setPrivacy(prev => ({ ...prev, [key]: !prev[key as keyof typeof privacy] }))}
                  />
                </div>
              ))}

              <div className="pt-3 border-t space-y-2">
                {[
                  { icon: Lock, label: 'Alterar Palavra-passe Mestre' },
                  { icon: Eye, label: 'Registo de Acessos (Auditoria)' },
                ].map(({ icon: Icon, label }) => (
                  <button key={label} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm text-gray-700 transition-colors">
                    <Icon size={16} className="text-gray-400" />
                    {label}
                    <ChevronRight size={14} className="ml-auto text-gray-400" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Evaluation weights */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings size={18} className="text-endiama-green" />
                <h3 className="font-bold text-gray-900">Pesos da Avaliação 360°</h3>
              </div>
              <span className={clsx(
                'text-sm font-bold px-3 py-1 rounded-full',
                totalWeight === 100 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              )}>
                Total: {totalWeight}%
              </span>
            </div>
            <div className="p-5 space-y-4">
              {[
                { key: 'autoavaliacao', label: 'Autoavaliação', color: 'bg-purple-500' },
                { key: 'gestor', label: 'Avaliação do Gestor', color: 'bg-endiama-green' },
                { key: 'colegas', label: 'Avaliação de Colegas', color: 'bg-blue-500' },
                { key: 'subordinados', label: 'Avaliação de Subordinados', color: 'bg-orange-500' },
                { key: 'rh', label: 'Avaliação de RH', color: 'bg-red-500' },
              ].map(({ key, label, color }) => (
                <div key={key}>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-sm font-medium text-gray-700">{label}</label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={weights[key as keyof typeof weights]}
                        onChange={e => setWeights(prev => ({ ...prev, [key]: parseInt(e.target.value) || 0 }))}
                        className="w-16 text-center border border-gray-200 rounded-lg py-1 text-sm font-bold outline-none focus:border-endiama-green"
                      />
                      <span className="text-sm text-gray-500">%</span>
                    </div>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className={clsx('h-2 rounded-full transition-all', color)}
                      style={{ width: `${weights[key as keyof typeof weights]}%` }}
                    />
                  </div>
                </div>
              ))}
              {totalWeight !== 100 && (
                <p className="text-xs text-red-600 font-medium">
                  ⚠ Os pesos devem somar 100%. Actualmente somam {totalWeight}%.
                </p>
              )}
            </div>
          </div>

          {/* Data management */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-5 py-4 border-b flex items-center gap-2">
              <Database size={18} className="text-endiama-green" />
              <h3 className="font-bold text-gray-900">Gestão de Dados</h3>
            </div>
            <div className="p-5 space-y-3">
              {[
                { icon: Download, label: 'Exportar Todos os Dados (CSV)', desc: 'Download completo dos dados do sistema' },
                { icon: Download, label: 'Exportar Relatório Global (PDF)', desc: 'Relatório executivo completo em PDF' },
                { icon: Upload, label: 'Importar Colaboradores (Excel)', desc: 'Carregar lista de colaboradores' },
                { icon: RefreshCw, label: 'Sincronizar com Sistema RH', desc: 'Actualizar dados do sistema de RH' },
              ].map(({ icon: Icon, label, desc }) => (
                <button key={label} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border border-gray-200 hover:bg-gray-50 text-left transition-colors">
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <Icon size={15} className="text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{label}</p>
                    <p className="text-xs text-gray-500">{desc}</p>
                  </div>
                  <ChevronRight size={14} className="text-gray-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex justify-end gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-gray-200 text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
            Cancelar Alterações
          </button>
          <button
            onClick={handleSave}
            className={clsx(
              'flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold transition-all',
              saved ? 'bg-green-600' : ''
            )}
            style={saved ? {} : { background: 'linear-gradient(135deg, #0B7A4B, #085c38)' }}
          >
            {saved ? (
              <><span>✓</span> Guardado!</>
            ) : (
              <><Save size={15} /> Guardar Configurações</>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
