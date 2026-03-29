import { useQuery } from '@tanstack/react-query'
import { Task } from '@/types/task'

interface JournalEntry {
  date: string
  tasks: Task[]
  completedCount: number
  totalCount: number
  companionComment: string
}

async function fetchJournal(limit = 30): Promise<JournalEntry[]> {
  const res = await fetch(`/api/journal?limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch journal')
  return res.json()
}

export function useJournal(limit?: number) {
  return useQuery({
    queryKey: ['journal', limit],
    queryFn: () => fetchJournal(limit),
    staleTime: 2 * 60 * 1000,
  })
}
