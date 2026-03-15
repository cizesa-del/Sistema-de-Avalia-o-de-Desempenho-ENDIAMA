export type UserRole = 'admin' | 'rh' | 'gestor' | 'colaborador'

export type EvaluatorType = 'autoavaliacao' | 'gestor' | 'colega' | 'subordinado' | 'rh'

export type EvaluationStatus = 'pendente' | 'em_progresso' | 'concluida'

export type CycleStatus = 'planeamento' | 'ativo' | 'encerrado'

export type UserStatus = 'ativo' | 'inativo'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  department: string
  position: string
  managerId?: string
  managerName?: string
  status: UserStatus
  avatar?: string
  joinDate: string
}

export interface Department {
  id: string
  name: string
  description: string
  managerId: string
  managerName: string
  collaboratorsCount: number
  avgPerformance: number
}

export interface EvaluationCriteria {
  id: string
  name: string
  description: string
  category: string
  weight: number
  maxScore: 5
}

export interface CriteriaScore {
  criteriaId: string
  criteriaName: string
  score: number
  comment: string
}

export interface EvaluationForm {
  id: string
  cycleId: string
  evaluatorId: string
  evaluatorName: string
  evaluatorType: EvaluatorType
  evaluatedId: string
  evaluatedName: string
  scores: CriteriaScore[]
  overallComment: string
  status: EvaluationStatus
  submittedAt?: string
  createdAt: string
}

export interface EvaluationCycle {
  id: string
  name: string
  year: number
  startDate: string
  endDate: string
  status: CycleStatus
  description: string
  evaluationsTotal: number
  evaluationsCompleted: number
}

export interface PerformanceResult {
  userId: string
  userName: string
  department: string
  position: string
  cycleId: string
  cycleName: string
  finalScore: number
  scores: {
    autoavaliacao: number
    gestor: number
    colegas: number
    subordinados: number
    rh: number
  }
  criteriaScores: {
    criteriaId: string
    criteriaName: string
    avgScore: number
  }[]
  classification: 'excelente' | 'bom' | 'satisfatorio' | 'insatisfatorio'
  aiAnalysis?: AIAnalysis
}

export interface AIAnalysis {
  summary: string
  strengths: string[]
  improvements: string[]
  trainingRecommendations: string[]
  talentClassification: 'alto_potencial' | 'solido' | 'a_desenvolver' | 'critico'
}

export interface Notification {
  id: string
  userId: string
  type: 'avaliacao_iniciada' | 'avaliacao_pendente' | 'avaliacao_concluida'
  title: string
  message: string
  read: boolean
  createdAt: string
}

export interface DashboardStats {
  totalCollaborators: number
  activeEvaluations: number
  completedEvaluations: number
  pendingEvaluations: number
  avgPerformance: number
  topPerformers: PerformanceResult[]
  lowPerformers: PerformanceResult[]
  departmentStats: {
    department: string
    avgScore: number
    total: number
    completed: number
  }[]
}
