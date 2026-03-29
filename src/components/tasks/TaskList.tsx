'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Task } from '@/types/task'
import TaskItem from './TaskItem'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

interface TaskListProps {
  tasks: Task[]
  onToggle: (id: string, completed: boolean) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
  showCompleted?: boolean
  isLoading?: boolean
}

export default function TaskList({
  tasks,
  onToggle,
  onDelete,
  onEdit,
  showCompleted = true,
  isLoading,
}: TaskListProps) {
  const incomplete = tasks.filter((t) => !t.completed)
  const completed = tasks.filter((t) => t.completed)

  if (isLoading) {
    return (
      <div className="space-y-2 py-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 p-3 animate-pulse">
            <div className="w-5 h-5 rounded-full bg-gray-200" />
            <div className="flex-1 h-4 bg-gray-200 rounded-full" />
          </div>
        ))}
      </div>
    )
  }

  if (tasks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center py-10 text-center"
      >
        <div className="text-4xl mb-3">🌱</div>
        <p className="text-sm font-display font-semibold text-gray-500">No tasks yet</p>
        <p className="text-xs text-gray-400 mt-1 font-body">Add something small to get started</p>
      </motion.div>
    )
  }

  return (
    <div className="space-y-1">
      {/* Incomplete tasks */}
      <div className="space-y-1">
        <AnimatePresence mode="popLayout">
          {incomplete.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))}
        </AnimatePresence>

        {incomplete.length === 0 && completed.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-3 text-center"
          >
            <p className="text-sm font-body text-gray-500">
              All done for today! 🎉
            </p>
          </motion.div>
        )}
      </div>

      {/* Completed tasks section */}
      {showCompleted && completed.length > 0 && (
        <div className={cn('space-y-1', incomplete.length > 0 && 'pt-2')}>
          {incomplete.length > 0 && (
            <div className="flex items-center gap-2 py-1">
              <div className="flex-1 h-px bg-gray-100" />
              <Badge variant="green" size="sm">
                ✓ {completed.length} completed
              </Badge>
              <div className="flex-1 h-px bg-gray-100" />
            </div>
          )}
          <AnimatePresence mode="popLayout">
            {completed.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onEdit={onEdit}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
