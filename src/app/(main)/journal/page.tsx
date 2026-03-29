'use client'

import { useJournal } from '@/hooks/useJournal'
import JournalDayEntry from '@/components/journal/JournalDayEntry'
import { Card } from '@/components/ui/Card'
import { motion } from 'framer-motion'

export default function JournalPage() {
  const { data: entries = [], isLoading } = useJournal(30)

  const totalCompleted = entries.reduce((sum, e) => sum + e.completedCount, 0)
  const totalTasks = entries.reduce((sum, e) => sum + e.totalCount, 0)
  const activeDays = entries.filter((e) => e.totalCount > 0).length

  return (
    <div className="p-5 md:p-7 max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-black text-gray-800">Your Journey 📖</h1>
        <p className="text-gray-500 font-body text-sm mt-1">
          Every task is a step worth remembering.
        </p>
      </div>

      {/* Summary stats */}
      {!isLoading && entries.length > 0 && (
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Card padding="sm" className="text-center">
            <p className="text-2xl font-display font-black text-puff-purple-500">{totalCompleted}</p>
            <p className="text-xs font-body text-gray-400 mt-0.5">Tasks completed</p>
          </Card>
          <Card padding="sm" className="text-center">
            <p className="text-2xl font-display font-black text-puff-purple-500">{activeDays}</p>
            <p className="text-xs font-body text-gray-400 mt-0.5">Days tracked</p>
          </Card>
          <Card padding="sm" className="text-center">
            <p className="text-2xl font-display font-black text-puff-purple-500">
              {totalTasks > 0 ? Math.round((totalCompleted / totalTasks) * 100) : 0}%
            </p>
            <p className="text-xs font-body text-gray-400 mt-0.5">Completion rate</p>
          </Card>
        </div>
      )}

      {/* Loading */}
      {isLoading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl p-5 animate-pulse border border-gray-100">
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-3" />
              <div className="h-2 bg-gray-200 rounded w-full mb-2" />
              <div className="h-3 bg-gray-100 rounded w-2/3" />
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && entries.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="text-5xl mb-4">🌱</div>
          <h3 className="text-lg font-display font-bold text-gray-600 mb-2">Your journey starts here</h3>
          <p className="text-sm font-body text-gray-400 max-w-xs">
            Complete your first task on the dashboard and it'll appear here as a memory 💛
          </p>
        </div>
      )}

      {/* Entries */}
      {!isLoading && entries.length > 0 && (
        <div className="space-y-3">
          {entries.map((entry, i) => (
            <motion.div
              key={entry.date}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <JournalDayEntry entry={entry} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
