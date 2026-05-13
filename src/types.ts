export interface Baby {
  name: string
  birthDate: string
  gender: 'boy' | 'girl'
  photo?: string
}

export interface GrowthRecord {
  id: string
  date: string
  height?: number  // cm
  weight?: number  // kg
  milestones: string[]  // 达成的里程碑
  notes?: string
  photo?: string
}

export interface Milestone {
  id: string
  monthMin: number
  monthMax: number
  category: 'motor' | 'language' | 'cognitive' | 'social'
  title: string
  description: string
  tips: string[]
}

export interface AIMilestoneAnalysis {
  overallLevel: 'excellent' | 'good' | 'normal' | 'needs-attention'
  summary: string
  strengths: string[]
  suggestions: string[]
  nextMilestones: Milestone[]
}