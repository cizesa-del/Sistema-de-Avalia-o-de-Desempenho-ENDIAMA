// ============================================================
// PORTAL MINEIRO – Type Definitions
// ENDIAMA E.P. – Sistema de Monitorização Mineira
// ============================================================

export type PortalUserRole = 'admin' | 'gestor' | 'analista' | 'utilizador'

export interface PortalUser {
  id: string
  name: string
  email: string
  role: PortalUserRole
  department: string
  lastLogin: string
  active: boolean
  permissions: PortalPermission[]
}

export interface PortalPermission {
  module: string
  actions: Array<'read' | 'write' | 'delete' | 'export'>
}

// ─── Mines ────────────────────────────────────────────────
export type MineStatus = 'active' | 'maintenance' | 'suspended'
export type MineType = 'Kimberlítica' | 'Aluvionar' | 'Primária'

export interface Mine {
  id: string
  name: string
  code: string
  province: string
  type: MineType
  status: MineStatus
  capacityPerDay: number   // carats/day
  manager: string
  workforce: number
  areaHa: number           // hectares
  operationalSince: string
  lat: number
  lng: number
}

// ─── Production ───────────────────────────────────────────
export interface ProductionRecord {
  date: string
  mineId: string
  carats: number
  gemPct: number           // gem-quality %
  revenueUSD: number
  opexUSD: number
  equipmentUtilPct: number
  shifts: number
}

export interface DailyProduction {
  date: string             // 'YYYY-MM-DD'
  carats: number
  revenue: number
  cost: number
  margin: number
}

// ─── Alerts ───────────────────────────────────────────────
export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical'
export type AlertType = 'production' | 'logistics' | 'cost' | 'equipment' | 'safety'
export type AlertStatus = 'open' | 'acknowledged' | 'resolved'

export interface Alert {
  id: string
  type: AlertType
  severity: AlertSeverity
  title: string
  description: string
  mineId: string
  mineName: string
  timestamp: string
  status: AlertStatus
  assignedTo?: string
  resolvedAt?: string
}

// ─── Equipment ────────────────────────────────────────────
export type EquipmentStatus = 'operational' | 'maintenance' | 'breakdown'

export interface Equipment {
  id: string
  name: string
  type: string
  model: string
  mineId: string
  status: EquipmentStatus
  utilizationPct: number
  lastMaintenance: string
  nextMaintenance: string
  hoursOperated: number
}

// ─── Inventory ────────────────────────────────────────────
export interface Inventory {
  mineId: string
  roughCarats: number
  processedCarats: number
  rejectedCarats: number
  estimatedValueUSD: number
  lastUpdated: string
}

// ─── Reports ──────────────────────────────────────────────
export type ReportType = 'production' | 'financial' | 'operational' | 'executive'
export type ReportFormat = 'pdf' | 'excel' | 'csv'
export type ReportStatus = 'generated' | 'scheduled' | 'generating'

export interface ReportRecord {
  id: string
  name: string
  type: ReportType
  format: ReportFormat
  createdAt: string
  createdBy: string
  period: string
  status: ReportStatus
  sizeKb: number
}

// ─── Audit ────────────────────────────────────────────────
export interface AuditLog {
  id: string
  userId: string
  userName: string
  role: PortalUserRole
  action: string
  module: string
  details: string
  timestamp: string
  ipAddress: string
}

// ─── SAP Integration ──────────────────────────────────────
export type SAPModule = 'MM' | 'PM' | 'FI' | 'CO' | 'BI'
export type SAPStatus = 'connected' | 'disconnected' | 'error' | 'syncing'

export interface SAPIntegration {
  module: SAPModule
  name: string
  description: string
  status: SAPStatus
  lastSync: string
  recordsSync: number
  endpoint: string
  version: string
}

// ─── Dashboard KPI ────────────────────────────────────────
export interface KPICard {
  id: string
  label: string
  value: string
  unit: string
  change: number         // % vs previous period
  trend: 'up' | 'down' | 'stable'
  target?: string
  status: 'good' | 'warning' | 'critical'
}
