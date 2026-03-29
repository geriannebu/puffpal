'use client'

import { motion } from 'framer-motion'
import { getEncouragementMessage } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface CompanionMessageProps {
  message?: string
  completedCount?: number
  className?: string
  position?: 'above' | 'side'
}

export default function CompanionMessage({
  message,
  completedCount = 0,
  className,
  position = 'above',
}: CompanionMessageProps) {
  const text = message || getEncouragementMessage(completedCount)

  return (
    <motion.div
      initial={{ opacity: 0, y: position === 'above' ? 10 : 0, x: position === 'side' ? 10 : 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: position === 'above' ? 10 : 0, x: position === 'side' ? 10 : 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className={cn('relative inline-block', className)}
    >
      {/* Speech bubble */}
      <div className="bg-white rounded-2xl px-4 py-3 shadow-soft border border-puff-lavender/30 max-w-[280px]">
        <p className="text-sm font-body text-gray-700 leading-relaxed">{text}</p>
      </div>

      {/* Tail */}
      {position === 'above' && (
        <div className="absolute bottom-[-8px] left-1/2 -translate-x-1/2">
          <div
            className="w-0 h-0"
            style={{
              borderLeft: '8px solid transparent',
              borderRight: '8px solid transparent',
              borderTop: '8px solid white',
              filter: 'drop-shadow(0 2px 1px rgba(200,160,255,0.15))',
            }}
          />
        </div>
      )}

      {position === 'side' && (
        <div className="absolute left-[-8px] top-1/2 -translate-y-1/2">
          <div
            className="w-0 h-0"
            style={{
              borderTop: '8px solid transparent',
              borderBottom: '8px solid transparent',
              borderRight: '8px solid white',
            }}
          />
        </div>
      )}
    </motion.div>
  )
}
