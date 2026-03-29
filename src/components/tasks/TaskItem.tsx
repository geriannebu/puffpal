'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Task } from '@/types/task'
import { cn } from '@/lib/utils'

interface TaskItemProps {
  task: Task
  onToggle: (id: string, completed: boolean) => void
  onDelete: (id: string) => void
  onEdit: (id: string, title: string) => void
}

export default function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(task.title)
  const [showActions, setShowActions] = useState(false)

  const handleToggle = () => {
    onToggle(task.id, !task.completed)
  }

  const handleSaveEdit = () => {
    const trimmed = editValue.trim()
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed)
    }
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditValue(task.title)
    setIsEditing(false)
  }

  const handleDelete = () => {
    if (confirm('Remove this task?')) {
      onDelete(task.id)
    }
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'group flex items-center gap-3 p-3 rounded-xl transition-all duration-200',
        task.completed ? 'bg-gray-50/80' : 'bg-white hover:bg-puff-cream/30',
        showActions && 'bg-puff-cream/30'
      )}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      {/* Checkbox */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={handleToggle}
        className={cn(
          'flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all duration-300 flex items-center justify-center',
          task.completed
            ? 'bg-puff-purple-400 border-puff-purple-400'
            : 'border-puff-lavender hover:border-puff-purple-400'
        )}
      >
        {task.completed && (
          <motion.svg
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3 h-3"
          >
            <polyline points="20 6 9 17 4 12" />
          </motion.svg>
        )}
      </motion.button>

      {/* Title or edit input */}
      {isEditing ? (
        <input
          type="text"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSaveEdit()
            if (e.key === 'Escape') handleCancelEdit()
          }}
          autoFocus
          className="flex-1 text-sm font-body bg-white border border-puff-lavender rounded-lg px-2 py-1 outline-none focus:ring-2 focus:ring-puff-purple-300"
          maxLength={200}
        />
      ) : (
        <motion.span
          animate={{
            opacity: task.completed ? 0.5 : 1,
          }}
          className={cn(
            'flex-1 text-sm font-body transition-all duration-300',
            task.completed ? 'line-through text-gray-400' : 'text-gray-700'
          )}
        >
          {task.title}
        </motion.span>
      )}

      {/* Edit/Delete actions */}
      {isEditing ? (
        <div className="flex items-center gap-1">
          <button
            onClick={handleSaveEdit}
            className="text-xs px-2 py-1 bg-puff-purple-400 text-white rounded-lg font-display font-semibold hover:bg-puff-purple-500 transition-colors"
          >
            Save
          </button>
          <button
            onClick={handleCancelEdit}
            className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-lg font-display font-semibold hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div
          className={cn(
            'flex items-center gap-1 transition-opacity duration-150',
            showActions ? 'opacity-100' : 'opacity-0'
          )}
        >
          {/* Edit */}
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-puff-purple-500 hover:bg-puff-lavender/30 transition-all"
            title="Edit task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-50 transition-all"
            title="Delete task"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
            </svg>
          </button>
        </div>
      )}
    </motion.div>
  )
}
