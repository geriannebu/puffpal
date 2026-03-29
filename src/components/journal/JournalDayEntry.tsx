'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getDayLabel, getCompanionComment } from '@/lib/utils'
import { Task } from '@/types/task'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

interface JournalDayData {
  date: string
  tasks: Task[]
  completedCount: number
  totalCount: number
  companionComment?: string
}

interface JournalDayEntryProps {
  entry: JournalDayData
}

export default function JournalDayEntry({ entry }: JournalDayEntryProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const { date, tasks, completedCount, totalCount, companionComment } = entry
  const label = getDayLabel(date)
  const comment = companionComment || getCompanionComment(completedCount, totalCount)

  const completedTasks = tasks.filter((t) => t.completed)
  const incompleteTasks = tasks.filter((t) => !t.completed)
  const ratio = totalCount > 0 ? completedCount / totalCount : 0

  const progressColor =
    ratio >= 1 ? 'bg-emerald-400' :
    ratio >= 0.5 ? 'bg-puff-purple-400' :
    ratio > 0 ? 'bg-puff-peach' :
    'bg-gray-200'

  return (
    <Card className="overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-display font-bold text-gray-800">{label}</h3>
              {ratio >= 1 && (
                <span className="text-sm">🌟</span>
              )}
            </div>

            {/* Progress bar */}
            <div className="mt-2 flex items-center gap-2">
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.round(ratio * 100)}%` }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  className={cn('h-full rounded-full', progressColor)}
                />
              </div>
              <span className="text-xs font-display font-semibold text-gray-500 whitespace-nowrap">
                {completedCount}/{totalCount}
              </span>
            </div>

            <p className="mt-1.5 text-xs font-body text-gray-500 italic">{comment}</p>
          </div>

          <div className="flex-shrink-0 flex items-center gap-1 text-gray-400">
            <span className="text-xs font-body hidden sm:block">
              {isExpanded ? 'Less' : 'Details'}
            </span>
            <motion.svg
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4"
            >
              <polyline points="6 9 12 15 18 9" />
            </motion.svg>
          </div>
        </div>
      </button>

      {/* Expandable task list */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-3 border-t border-gray-100 pt-4">
              {/* Completed tasks */}
              {completedTasks.length > 0 && (
                <div>
                  <p className="text-xs font-display font-semibold text-emerald-600 mb-2">Completed</p>
                  <div className="space-y-1.5">
                    {completedTasks.map((task) => (
                      <div key={task.id} className="flex items-center gap-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-emerald-400 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                        <span className="text-sm font-body text-gray-600">{task.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Incomplete tasks */}
              {incompleteTasks.length > 0 && (
                <div>
                  <p className="text-xs font-display font-semibold text-gray-400 mb-2">Not completed</p>
                  <div className="space-y-1.5">
                    {incompleteTasks.map((task) => (
                      <div key={task.id} className="flex items-center gap-2">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full border-2 border-gray-200 flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2.5" strokeLinecap="round" className="w-2.5 h-2.5">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                          </svg>
                        </div>
                        <span className="text-sm font-body text-gray-400 line-through">{task.title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tasks.length === 0 && (
                <p className="text-sm font-body text-gray-400 italic">No tasks recorded for this day.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
