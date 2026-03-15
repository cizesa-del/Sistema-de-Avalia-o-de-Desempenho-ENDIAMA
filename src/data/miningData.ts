// ============================================================
// PORTAL MINEIRO – Mock Data
// Minas de Diamantes de Angola – ENDIAMA E.P.
// ============================================================

import type {
  PortalUser, Mine, ProductionRecord, DailyProduction,
  Alert, Equipment, Inventory, ReportRecord, AuditLog, SAPIntegration
} from '@/lib/portal-types'

// ─── Portal Users ─────────────────────────────────────────
export const portalUsers: PortalUser[] = [
  {
    id: 'pu-001',
    name: 'General António Figueiredo',
    email: 'antonio.figueiredo@endiama.ao',
    role: 'admin',
    department: 'Direcção Geral',
    lastLogin: '2026-03-15T08:12:00Z',
    active: true,
    permissions: [
      { module: 'dashboard', actions: ['read', 'write', 'delete', 'export'] },
      { module: 'utilizadores', actions: ['read', 'write', 'delete'] },
      { module: 'relatorios', actions: ['read', 'write', 'export'] },
      { module: 'configuracoes', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'pu-002',
    name: 'Dra. Maria Kiluanje',
    email: 'maria.kiluanje@endiama.ao',
    role: 'gestor',
    department: 'Operações Mineiras',
    lastLogin: '2026-03-15T07:45:00Z',
    active: true,
    permissions: [
      { module: 'dashboard', actions: ['read', 'export'] },
      { module: 'operacoes', actions: ['read'] },
      { module: 'relatorios', actions: ['read', 'export'] },
    ],
  },
  {
    id: 'pu-003',
    name: 'Eng. Carlos Baptista',
    email: 'carlos.baptista@endiama.ao',
    role: 'analista',
    department: 'Análise Estratégica',
    lastLogin: '2026-03-14T16:30:00Z',
    active: true,
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'operacoes', actions: ['read', 'write'] },
      { module: 'relatorios', actions: ['read', 'write', 'export'] },
      { module: 'alertas', actions: ['read', 'write'] },
    ],
  },
  {
    id: 'pu-004',
    name: 'João Sebastião Neto',
    email: 'joao.neto@endiama.ao',
    role: 'utilizador',
    department: 'Produção – Catoca',
    lastLogin: '2026-03-13T09:00:00Z',
    active: true,
    permissions: [
      { module: 'dashboard', actions: ['read'] },
      { module: 'operacoes', actions: ['read'] },
    ],
  },
]

// ─── Mines ────────────────────────────────────────────────
export const mines: Mine[] = [
  {
    id: 'mine-catoca',
    name: 'Catoca',
    code: 'CAT',
    province: 'Lunda Sul',
    type: 'Kimberlítica',
    status: 'active',
    capacityPerDay: 32000,
    manager: 'Eng. Pedro Luvualu',
    workforce: 4800,
    areaHa: 12400,
    operationalSince: '1997-01-15',
    lat: -9.25,
    lng: 20.41,
  },
  {
    id: 'mine-luaxe',
    name: 'Luaxe',
    code: 'LUX',
    province: 'Lunda Sul',
    type: 'Kimberlítica',
    status: 'active',
    capacityPerDay: 16000,
    manager: 'Eng. Rosa Bumba',
    workforce: 2200,
    areaHa: 6800,
    operationalSince: '2018-06-01',
    lat: -9.47,
    lng: 20.68,
  },
  {
    id: 'mine-fucauma',
    name: 'Fucauma',
    code: 'FUC',
    province: 'Lunda Norte',
    type: 'Primária',
    status: 'active',
    capacityPerDay: 8500,
    manager: 'Eng. Manuel Neto',
    workforce: 1100,
    areaHa: 3200,
    operationalSince: '2010-09-20',
    lat: -8.38,
    lng: 20.73,
  },
  {
    id: 'mine-lulo',
    name: 'Lulo',
    code: 'LUL',
    province: 'Lunda Norte',
    type: 'Aluvionar',
    status: 'maintenance',
    capacityPerDay: 5200,
    manager: 'Eng. Ana Domingos',
    workforce: 680,
    areaHa: 1900,
    operationalSince: '2015-03-10',
    lat: -8.12,
    lng: 21.45,
  },
  {
    id: 'mine-cuango',
    name: 'Cuango',
    code: 'CNG',
    province: 'Lunda Norte',
    type: 'Aluvionar',
    status: 'active',
    capacityPerDay: 4800,
    manager: 'Eng. Filipe Mateus',
    workforce: 590,
    areaHa: 1600,
    operationalSince: '2012-07-05',
    lat: -8.55,
    lng: 21.20,
  },
]

// ─── Helper: generate daily production series ──────────────
function generateDailyProduction(
  mineId: string,
  baseCarats: number,
  baseRevenue: number,
  days = 30,
): ProductionRecord[] {
  const records: ProductionRecord[] = []
  const today = new Date('2026-03-15')
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const variance = 0.85 + Math.random() * 0.30
    const carats = Math.round(baseCarats * variance)
    const revenue = Math.round(baseRevenue * variance * (0.95 + Math.random() * 0.10))
    const opex = Math.round(revenue * (0.42 + Math.random() * 0.08))
    records.push({
      date: d.toISOString().slice(0, 10),
      mineId,
      carats,
      gemPct: Math.round(62 + Math.random() * 16),
      revenueUSD: revenue,
      opexUSD: opex,
      equipmentUtilPct: Math.round(78 + Math.random() * 18),
      shifts: 3,
    })
  }
  return records
}

export const productionRecords: ProductionRecord[] = [
  ...generateDailyProduction('mine-catoca', 30200, 4_850_000),
  ...generateDailyProduction('mine-luaxe', 14800, 2_380_000),
  ...generateDailyProduction('mine-fucauma', 7900, 1_270_000),
  ...generateDailyProduction('mine-lulo', 2100, 340_000),   // maintenance – low
  ...generateDailyProduction('mine-cuango', 4500, 720_000),
]

// ─── Consolidated 30-day daily totals for dashboard chart ──
export function getConsolidatedDailyProduction(): DailyProduction[] {
  const map = new Map<string, DailyProduction>()
  for (const r of productionRecords) {
    const ex = map.get(r.date) ?? { date: r.date, carats: 0, revenue: 0, cost: 0, margin: 0 }
    ex.carats += r.carats
    ex.revenue += r.revenueUSD
    ex.cost += r.opexUSD
    map.set(r.date, ex)
  }
  return Array.from(map.values())
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(d => ({ ...d, margin: d.revenue - d.cost }))
}

// ─── Alerts ───────────────────────────────────────────────
export const alerts: Alert[] = [
  {
    id: 'alt-001',
    type: 'production',
    severity: 'critical',
    title: 'Queda crítica de produção – Lulo',
    description: 'A mina de Lulo registou queda de 58% na produção diária. Capacidade operacional comprometida por manutenção não planeada.',
    mineId: 'mine-lulo',
    mineName: 'Lulo',
    timestamp: '2026-03-15T06:30:00Z',
    status: 'open',
  },
  {
    id: 'alt-002',
    type: 'equipment',
    severity: 'high',
    title: 'Pá carregadeira CAT 994K – avaria',
    description: 'Equipamento CAT-994K-07 parado por falha hidráulica. Impacto estimado de 12% na produção do turno.',
    mineId: 'mine-catoca',
    mineName: 'Catoca',
    timestamp: '2026-03-15T04:15:00Z',
    status: 'acknowledged',
    assignedTo: 'Eng. Pedro Luvualu',
  },
  {
    id: 'alt-003',
    type: 'cost',
    severity: 'high',
    title: 'OPEX acima do orçamento – Fucauma',
    description: 'Custos operacionais da Fucauma excedem o orçamento mensal em 22%. Revisão urgente solicitada pela gestão financeira.',
    mineId: 'mine-fucauma',
    mineName: 'Fucauma',
    timestamp: '2026-03-14T18:00:00Z',
    status: 'open',
  },
  {
    id: 'alt-004',
    type: 'logistics',
    severity: 'medium',
    title: 'Atraso na expedição – Catoca',
    description: 'Dois caminhões blindados com atraso de 4 horas. Inventário de diamantes processados acima do limite.',
    mineId: 'mine-catoca',
    mineName: 'Catoca',
    timestamp: '2026-03-14T14:30:00Z',
    status: 'acknowledged',
    assignedTo: 'Dra. Maria Kiluanje',
  },
  {
    id: 'alt-005',
    type: 'safety',
    severity: 'medium',
    title: 'Incidente de segurança – Cuango',
    description: 'Derrame menor de combustível no parque de máquinas. Equipa de contenção activada. Sem feridos.',
    mineId: 'mine-cuango',
    mineName: 'Cuango',
    timestamp: '2026-03-14T11:00:00Z',
    status: 'resolved',
    resolvedAt: '2026-03-14T13:45:00Z',
  },
  {
    id: 'alt-006',
    type: 'production',
    severity: 'low',
    title: 'Produção abaixo da meta – Cuango',
    description: 'Cuango com produção 8% abaixo da meta semanal. Verificar eficiência do processamento.',
    mineId: 'mine-cuango',
    mineName: 'Cuango',
    timestamp: '2026-03-13T20:00:00Z',
    status: 'open',
  },
]

// ─── Equipment ────────────────────────────────────────────
export const equipment: Equipment[] = [
  { id: 'eq-001', name: 'Escavadora Liebherr R 9400', type: 'Escavadora', model: 'R 9400', mineId: 'mine-catoca', status: 'operational', utilizationPct: 91, lastMaintenance: '2026-02-10', nextMaintenance: '2026-04-10', hoursOperated: 14200 },
  { id: 'eq-002', name: 'Pá Carregadeira CAT 994K-07', type: 'Pá Carregadeira', model: 'CAT 994K', mineId: 'mine-catoca', status: 'breakdown', utilizationPct: 0, lastMaintenance: '2026-01-20', nextMaintenance: '2026-03-20', hoursOperated: 18900 },
  { id: 'eq-003', name: 'Caminhão Komatsu 930E-4', type: 'Caminhão Mineiro', model: 'Komatsu 930E', mineId: 'mine-catoca', status: 'operational', utilizationPct: 87, lastMaintenance: '2026-03-01', nextMaintenance: '2026-05-01', hoursOperated: 11400 },
  { id: 'eq-004', name: 'Planta de Processamento A1', type: 'Processamento', model: 'DMS-A1', mineId: 'mine-catoca', status: 'operational', utilizationPct: 94, lastMaintenance: '2026-02-28', nextMaintenance: '2026-05-28', hoursOperated: 22100 },
  { id: 'eq-005', name: 'Escavadora Liebherr R 9350', type: 'Escavadora', model: 'R 9350', mineId: 'mine-luaxe', status: 'operational', utilizationPct: 88, lastMaintenance: '2026-02-15', nextMaintenance: '2026-04-15', hoursOperated: 8700 },
  { id: 'eq-006', name: 'Planta de Processamento L1', type: 'Processamento', model: 'DMS-L1', mineId: 'mine-luaxe', status: 'maintenance', utilizationPct: 0, lastMaintenance: '2026-03-10', nextMaintenance: '2026-06-10', hoursOperated: 10300 },
  { id: 'eq-007', name: 'Draga Alluvial F-01', type: 'Draga', model: 'IHC Beaver', mineId: 'mine-fucauma', status: 'operational', utilizationPct: 82, lastMaintenance: '2026-01-30', nextMaintenance: '2026-04-30', hoursOperated: 6800 },
  { id: 'eq-008', name: 'Draga Alluvial C-01', type: 'Draga', model: 'IHC Beaver', mineId: 'mine-cuango', status: 'operational', utilizationPct: 78, lastMaintenance: '2026-02-20', nextMaintenance: '2026-05-20', hoursOperated: 5400 },
]

// ─── Inventory ────────────────────────────────────────────
export const inventories: Inventory[] = [
  { mineId: 'mine-catoca', roughCarats: 48200, processedCarats: 12400, rejectedCarats: 3100, estimatedValueUSD: 32_400_000, lastUpdated: '2026-03-15T06:00:00Z' },
  { mineId: 'mine-luaxe', roughCarats: 21000, processedCarats: 5600, rejectedCarats: 1200, estimatedValueUSD: 14_800_000, lastUpdated: '2026-03-15T06:00:00Z' },
  { mineId: 'mine-fucauma', roughCarats: 11300, processedCarats: 2900, rejectedCarats: 650, estimatedValueUSD: 7_900_000, lastUpdated: '2026-03-15T06:00:00Z' },
  { mineId: 'mine-lulo', roughCarats: 3200, processedCarats: 820, rejectedCarats: 180, estimatedValueUSD: 2_200_000, lastUpdated: '2026-03-15T06:00:00Z' },
  { mineId: 'mine-cuango', roughCarats: 6800, processedCarats: 1740, rejectedCarats: 400, estimatedValueUSD: 4_600_000, lastUpdated: '2026-03-15T06:00:00Z' },
]

// ─── Reports ──────────────────────────────────────────────
export const reports: ReportRecord[] = [
  { id: 'rpt-001', name: 'Relatório Executivo – Fevereiro 2026', type: 'executive', format: 'pdf', createdAt: '2026-03-05T09:00:00Z', createdBy: 'Dra. Maria Kiluanje', period: 'Fev 2026', status: 'generated', sizeKb: 1840 },
  { id: 'rpt-002', name: 'Produção Mensal – Catoca', type: 'production', format: 'excel', createdAt: '2026-03-05T10:00:00Z', createdBy: 'Eng. Carlos Baptista', period: 'Fev 2026', status: 'generated', sizeKb: 320 },
  { id: 'rpt-003', name: 'Análise Financeira Q1 2026', type: 'financial', format: 'pdf', createdAt: '2026-03-10T14:00:00Z', createdBy: 'Dra. Maria Kiluanje', period: 'Q1 2026', status: 'generated', sizeKb: 2150 },
  { id: 'rpt-004', name: 'Relatório Operacional – Todas Minas', type: 'operational', format: 'excel', createdAt: '2026-03-12T11:00:00Z', createdBy: 'Eng. Carlos Baptista', period: 'Mar 2026', status: 'generated', sizeKb: 580 },
  { id: 'rpt-005', name: 'Produção Semanal – Mar 2026 W11', type: 'production', format: 'csv', createdAt: '2026-03-15T07:00:00Z', createdBy: 'Sistema Automático', period: '09-15 Mar 2026', status: 'scheduled', sizeKb: 0 },
  { id: 'rpt-006', name: 'Dashboard Executivo – Mar 2026', type: 'executive', format: 'pdf', createdAt: '2026-03-15T08:30:00Z', createdBy: 'Sistema Automático', period: 'Mar 2026', status: 'generating', sizeKb: 0 },
]

// ─── Audit Logs ───────────────────────────────────────────
export const auditLogs: AuditLog[] = [
  { id: 'log-001', userId: 'pu-001', userName: 'General António Figueiredo', role: 'admin', action: 'LOGIN', module: 'Autenticação', details: 'Login bem-sucedido', timestamp: '2026-03-15T08:12:00Z', ipAddress: '192.168.1.10' },
  { id: 'log-002', userId: 'pu-002', userName: 'Dra. Maria Kiluanje', role: 'gestor', action: 'VIEW', module: 'Dashboard', details: 'Visualizou dashboard executivo', timestamp: '2026-03-15T07:48:00Z', ipAddress: '192.168.1.22' },
  { id: 'log-003', userId: 'pu-003', userName: 'Eng. Carlos Baptista', role: 'analista', action: 'EXPORT', module: 'Relatórios', details: 'Exportou relatório: Produção Mensal – Catoca (Excel)', timestamp: '2026-03-15T07:30:00Z', ipAddress: '10.0.0.45' },
  { id: 'log-004', userId: 'pu-002', userName: 'Dra. Maria Kiluanje', role: 'gestor', action: 'ACKNOWLEDGE', module: 'Alertas', details: 'Reconheceu alerta ALT-002: Pá carregadeira avaria', timestamp: '2026-03-15T06:55:00Z', ipAddress: '192.168.1.22' },
  { id: 'log-005', userId: 'pu-001', userName: 'General António Figueiredo', role: 'admin', action: 'CREATE', module: 'Utilizadores', details: 'Criou utilizador: joao.neto@endiama.ao (utilizador)', timestamp: '2026-03-14T15:20:00Z', ipAddress: '192.168.1.10' },
  { id: 'log-006', userId: 'pu-003', userName: 'Eng. Carlos Baptista', role: 'analista', action: 'VIEW', module: 'Operações', details: 'Visualizou monitorização – Mina Fucauma', timestamp: '2026-03-14T14:10:00Z', ipAddress: '10.0.0.45' },
  { id: 'log-007', userId: 'pu-004', userName: 'João Sebastião Neto', role: 'utilizador', action: 'LOGIN', module: 'Autenticação', details: 'Login bem-sucedido', timestamp: '2026-03-13T09:00:00Z', ipAddress: '10.0.1.12' },
  { id: 'log-008', userId: 'pu-003', userName: 'Eng. Carlos Baptista', role: 'analista', action: 'GENERATE', module: 'Relatórios', details: 'Gerou relatório: Relatório Operacional – Todas Minas', timestamp: '2026-03-12T11:00:00Z', ipAddress: '10.0.0.45' },
]

// ─── SAP Integrations ─────────────────────────────────────
export const sapIntegrations: SAPIntegration[] = [
  { module: 'MM', name: 'SAP MM – Gestão de Materiais', description: 'Stocks, compras, gestão de fornecedores e materiais de consumo mineiro', status: 'connected', lastSync: '2026-03-15T06:00:00Z', recordsSync: 14850, endpoint: 'https://sap-erp.endiama.ao/api/mm/v2', version: 'SAP ECC 6.0' },
  { module: 'PM', name: 'SAP PM – Manutenção', description: 'Ordens de manutenção, inspecções de equipamentos e planos de manutenção preventiva', status: 'connected', lastSync: '2026-03-15T05:30:00Z', recordsSync: 3240, endpoint: 'https://sap-erp.endiama.ao/api/pm/v2', version: 'SAP ECC 6.0' },
  { module: 'FI', name: 'SAP FI – Finanças', description: 'Contabilidade financeira, balancetes, reconciliação de receitas e despesas operacionais', status: 'syncing', lastSync: '2026-03-15T07:45:00Z', recordsSync: 8920, endpoint: 'https://sap-erp.endiama.ao/api/fi/v2', version: 'SAP S/4HANA' },
  { module: 'CO', name: 'SAP CO – Controladoria', description: 'Centros de custos, análise de rentabilidade e controlo orçamental por mina', status: 'connected', lastSync: '2026-03-15T06:15:00Z', recordsSync: 5610, endpoint: 'https://sap-erp.endiama.ao/api/co/v2', version: 'SAP S/4HANA' },
  { module: 'BI', name: 'SAP BI – Business Intelligence', description: 'Relatórios analíticos, cubos OLAP, dashboards SAP Analytics Cloud', status: 'error', lastSync: '2026-03-14T22:00:00Z', recordsSync: 0, endpoint: 'https://sap-bi.endiama.ao/api/bw/v1', version: 'SAP BW/4HANA' },
]

// ─── Summary KPIs (computed) ──────────────────────────────
export function getPortalKPIs() {
  const today = productionRecords.filter(r => r.date === '2026-03-15')
  const yesterday = productionRecords.filter(r => r.date === '2026-03-14')

  const todayCarats = today.reduce((s, r) => s + r.carats, 0)
  const yestCarats = yesterday.reduce((s, r) => s + r.carats, 0)
  const todayRev = today.reduce((s, r) => s + r.revenueUSD, 0)
  const yestRev = yesterday.reduce((s, r) => s + r.revenueUSD, 0)
  const todayCost = today.reduce((s, r) => s + r.opexUSD, 0)
  const yestCost = yesterday.reduce((s, r) => s + r.opexUSD, 0)
  const avgUtil = today.length > 0 ? today.reduce((s, r) => s + r.equipmentUtilPct, 0) / today.length : 0

  const changePct = (curr: number, prev: number) => prev > 0 ? Math.round(((curr - prev) / prev) * 100) : 0

  return {
    caratsToday: todayCarats,
    caratsDelta: changePct(todayCarats, yestCarats),
    revenueToday: todayRev,
    revenueDelta: changePct(todayRev, yestRev),
    opexToday: todayCost,
    opexDelta: changePct(todayCost, yestCost),
    margin: todayRev > 0 ? Math.round(((todayRev - todayCost) / todayRev) * 100) : 0,
    equipmentUtil: Math.round(avgUtil),
    activeMines: mines.filter(m => m.status === 'active').length,
    openAlerts: alerts.filter(a => a.status === 'open').length,
    criticalAlerts: alerts.filter(a => a.severity === 'critical' && a.status === 'open').length,
  }
}
