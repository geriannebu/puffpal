'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import { AvatarConfig } from '@/types/avatar'
import { Task } from '@/types/task'
import { getEncouragementMessage } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface FloatingCompanionProps {
  avatar?: Partial<AvatarConfig>
  tasks?: Task[]
  contained?: boolean // if true, position absolute inside parent instead of fixed
}

export default function FloatingCompanion({
  avatar,
  tasks = [],
  contained = false,
}: FloatingCompanionProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0, posX: 0, posY: 0 })
  const companionRef = useRef<HTMLDivElement>(null)
  const hasMoved = useRef(false)

  const todayTasks = tasks.filter((t) => {
    const taskDate = new Date(t.date)
    const today = new Date()
    return taskDate.toDateString() === today.toDateString()
  })
  const incomplete = todayTasks.filter((t) => !t.completed)
  const completed = todayTasks.filter((t) => t.completed)
  const displayTasks = incomplete.slice(0, 5)
  const remaining = incomplete.length - 5

  const encouragement = getEncouragementMessage(completed.length)

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    hasMoved.current = false
    setIsDragging(true)
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      posX: position.x,
      posY: position.y,
    }
  }, [position])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return
      const dx = e.clientX - dragStart.current.x
      const dy = e.clientY - dragStart.current.y
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMoved.current = true
      setPosition({
        x: dragStart.current.posX + dx,
        y: dragStart.current.posY + dy,
      })
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove)
      window.addEventListener('mouseup', handleMouseUp)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  // Touch support
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    hasMoved.current = false
    setIsDragging(true)
    dragStart.current = {
      x: touch.clientX,
      y: touch.clientY,
      posX: position.x,
      posY: position.y,
    }
  }, [position])

  useEffect(() => {
    const handleTouchMove = (e: TouchEvent) => {
      if (!isDragging) return
      const touch = e.touches[0]
      const dx = touch.clientX - dragStart.current.x
      const dy = touch.clientY - dragStart.current.y
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) hasMoved.current = true
      setPosition({
        x: dragStart.current.posX + dx,
        y: dragStart.current.posY + dy,
      })
    }

    const handleTouchEnd = () => setIsDragging(false)

    if (isDragging) {
      window.addEventListener('touchmove', handleTouchMove, { passive: false })
      window.addEventListener('touchend', handleTouchEnd)
    }

    return () => {
      window.removeEventListener('touchmove', handleTouchMove)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  }, [isDragging])

  const handleClick = () => {
    if (!hasMoved.current) {
      setIsOpen((o) => !o)
    }
  }

  const positionStyle = contained
    ? {
        position: 'absolute' as const,
        bottom: `calc(24px - ${position.y}px)`,
        right: `calc(24px - ${position.x}px)`,
      }
    : {
        position: 'fixed' as const,
        bottom: `calc(24px - ${position.y}px)`,
        right: `calc(24px - ${position.x}px)`,
      }

  if (!avatar) return null

  return (
    <div
      ref={companionRef}
      style={{ ...positionStyle, zIndex: 50 }}
      className={cn(
        'select-none',
        isDragging && 'cursor-grabbing',
        !isDragging && 'cursor-grab'
      )}
    >
      {/* Mini Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-[90px] right-0 w-64 bg-white rounded-2xl shadow-soft-lg border border-puff-lavender/20 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-puff-lavender/40 to-puff-cream px-4 py-3 border-b border-puff-lavender/20">
              <p className="text-xs font-display font-bold text-puff-purple-600 uppercase tracking-wide">Today's Tasks</p>
              <p className="text-xs text-gray-500 mt-0.5">
                {completed.length}/{todayTasks.length} completed
              </p>
            </div>

            {/* Tasks */}
            <div className="px-4 py-3 space-y-2 max-h-48 overflow-y-auto">
              {displayTasks.length > 0 ? (
                <>
                  {displayTasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded-full border-2 border-puff-lavender flex-shrink-0" />
                      <p className="text-xs font-body text-gray-700 truncate">{task.title}</p>
                    </div>
                  ))}
                  {remaining > 0 && (
                    <p className="text-xs text-gray-400 font-body pl-6">+{remaining} more</p>
                  )}
                </>
              ) : (
                <p className="text-xs text-gray-400 font-body italic">
                  {todayTasks.length === 0
                    ? 'No tasks added yet 🌱'
                    : 'All tasks done! 🎉'}
                </p>
              )}
            </div>

            {/* Encouragement */}
            <div className="px-4 pb-3">
              <div className="bg-puff-cream/60 rounded-xl px-3 py-2">
                <p className="text-xs font-body text-gray-600 italic">{encouragement}</p>
              </div>
            </div>

            {/* Link */}
            <div className="px-4 pb-3">
              <Link
                href="/dashboard"
                className="block text-center text-xs font-display font-semibold text-puff-purple-500 hover:text-puff-purple-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Open Dashboard →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Companion Avatar */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onClick={handleClick}
        className={cn(
          'relative',
          isOpen && 'drop-shadow-lg'
        )}
      >
        <div className="w-20 h-20 rounded-full overflow-hidden shadow-puff bg-puff-cream">
          <AvatarDisplay avatar={avatar} size={80} />
        </div>
        {/* Avatar name badge */}
        {avatar.name && (
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-white rounded-full px-2 py-0.5 shadow-sm border border-puff-lavender/20 whitespace-nowrap">
            <p className="text-xs font-display font-semibold text-gray-600">{avatar.name}</p>
          </div>
        )}
        {/* Notification dot when tasks exist */}
        {incomplete.length > 0 && !isOpen && (
          <div className="absolute top-0 right-0 w-5 h-5 bg-puff-purple-400 rounded-full flex items-center justify-center shadow-sm">
            <span className="text-white text-xs font-bold">{Math.min(incomplete.length, 9)}</span>
          </div>
        )}
      </motion.div>
    </div>
  )
}
