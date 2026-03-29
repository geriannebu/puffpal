'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '@/hooks/useTasks'
import { useAvatar } from '@/hooks/useAvatar'
import AddTaskInput from '@/components/tasks/AddTaskInput'
import TaskList from '@/components/tasks/TaskList'
import CompanionMessage from '@/components/companion/CompanionMessage'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import { Card } from '@/components/ui/Card'
import { getGreeting, getEncouragementMessage } from '@/lib/utils'

export default function DashboardPage() {
  const { data: session } = useSession()
  const { data: tasks = [], isLoading: tasksLoading } = useTasks()
  const { data: avatar } = useAvatar()
  const createTask = useCreateTask()
  const updateTask = useUpdateTask()
  const deleteTask = useDeleteTask()

  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null)
  const [completedKey, setCompletedKey] = useState(0)

  const completedToday = tasks.filter((t) => t.completed).length
  const totalToday = tasks.length

  const handleAddTask = (title: string) => {
    createTask.mutate({ title })
  }

  const handleToggle = (id: string, completed: boolean) => {
    updateTask.mutate({ id, completed })
    if (completed) {
      const newCount = completedToday + 1
      const msg = getEncouragementMessage(newCount)
      setCelebrationMessage(msg)
      setCompletedKey((k) => k + 1)
      setTimeout(() => setCelebrationMessage(null), 3500)
    }
  }

  const handleEdit = (id: string, title: string) => {
    updateTask.mutate({ id, title })
  }

  const handleDelete = (id: string) => {
    deleteTask.mutate(id)
  }

  const greeting = getGreeting(session?.user?.name || 'friend')

  return (
    <div className="p-5 md:p-7 max-w-5xl mx-auto">
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-black text-gray-800">{greeting}</h1>
        <p className="text-gray-500 font-body text-sm mt-1">
          {totalToday === 0
            ? 'What small thing will you do today? 🌱'
            : `${completedToday} of ${totalToday} tasks done${completedToday === totalToday && totalToday > 0 ? ' — amazing! 🌟' : ''}`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Celebration message */}
          <AnimatePresence mode="wait">
            {celebrationMessage && (
              <motion.div
                key={completedKey}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="bg-gradient-to-r from-puff-lavender/40 to-puff-blush/30 rounded-2xl p-4 border border-puff-lavender/30">
                  <p className="text-sm font-display font-semibold text-puff-purple-600">
                    {celebrationMessage}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Tasks card */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-display font-bold text-gray-800">Today's Tasks</h2>
              {totalToday > 0 && (
                <span className="text-xs font-display font-semibold text-gray-400">
                  {completedToday}/{totalToday}
                </span>
              )}
            </div>

            <AddTaskInput onAdd={handleAddTask} isLoading={createTask.isPending} />

            <div className="mt-3">
              <TaskList
                tasks={tasks}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
                isLoading={tasksLoading}
                showCompleted
              />
            </div>
          </Card>

          {/* Quick stats */}
          {totalToday > 0 && (
            <div className="grid grid-cols-2 gap-3">
              <Card padding="sm">
                <p className="text-2xl font-display font-black text-puff-purple-500">{completedToday}</p>
                <p className="text-xs font-body text-gray-400 mt-0.5">Tasks completed today</p>
              </Card>
              <Card padding="sm">
                <p className="text-2xl font-display font-black text-puff-purple-500">
                  {totalToday > 0 ? Math.round((completedToday / totalToday) * 100) : 0}%
                </p>
                <p className="text-xs font-body text-gray-400 mt-0.5">Completion rate</p>
              </Card>
            </div>
          )}
        </div>

        {/* Right column: companion */}
        <div className="space-y-4">
          {avatar ? (
            <Card className="text-center">
              {/* Companion message */}
              <div className="mb-3">
                <CompanionMessage completedCount={completedToday} />
              </div>

              {/* Avatar with bounce */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                className="flex justify-center"
              >
                <AvatarDisplay avatar={avatar} size={140} />
              </motion.div>

              <p className="mt-3 text-base font-display font-bold text-gray-800">{avatar.name}</p>
              <p className="text-xs text-gray-400 font-body">Your faithful companion</p>

              <Link
                href="/companion"
                className="mt-4 inline-block text-xs font-display font-semibold text-puff-purple-500 hover:text-puff-purple-600 bg-puff-lavender/30 px-4 py-2 rounded-full transition-colors"
              >
                Companion Mode ✨
              </Link>
            </Card>
          ) : (
            <Card className="text-center py-6">
              <div className="text-3xl mb-3">🐾</div>
              <p className="text-sm font-display font-semibold text-gray-600 mb-3">
                No companion yet!
              </p>
              <Link
                href="/create-companion"
                className="inline-block px-4 py-2 bg-puff-purple-400 text-white text-sm font-display font-semibold rounded-full hover:bg-puff-purple-500 transition-colors"
              >
                Create Companion
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
