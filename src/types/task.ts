export interface Task {
  id: string
  title: string
  completed: boolean
  completedAt?: string | null
  createdAt: string
  date: string
}

export interface DayGroup {
  date: string
  tasks: Task[]
  completedCount: number
  totalCount: number
}
