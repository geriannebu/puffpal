import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Task } from '@/types/task'
import { format } from 'date-fns'

const TASKS_KEY = 'tasks'

async function fetchTasks(date?: string): Promise<Task[]> {
  const params = date ? `?date=${date}` : ''
  const res = await fetch(`/api/tasks${params}`)
  if (!res.ok) throw new Error('Failed to fetch tasks')
  return res.json()
}

export function useTasks(date?: Date) {
  const dateStr = date ? format(date, 'yyyy-MM-dd') : undefined
  return useQuery({
    queryKey: [TASKS_KEY, dateStr],
    queryFn: () => fetchTasks(dateStr),
  })
}

export function useCreateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ title, date }: { title: string; date?: string }) => {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, date }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to create task')
      }
      return res.json() as Promise<Task>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_KEY] })
    },
  })
}

export function useUpdateTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...data }: { id: string; title?: string; completed?: boolean }) => {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to update task')
      }
      return res.json() as Promise<Task>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_KEY] })
      queryClient.invalidateQueries({ queryKey: ['journal'] })
    },
  })
}

export function useDeleteTask() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to delete task')
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [TASKS_KEY] })
      queryClient.invalidateQueries({ queryKey: ['journal'] })
    },
  })
}
