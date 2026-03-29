'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

const EMOJIS = ['🌸', '💛', '✨', '🎉', '💪', '🌟', '🫂', '🍀']

interface EncouragementButtonProps {
  onSend: (emoji: string) => void
  isLoading?: boolean
  size?: 'sm' | 'md'
}

export default function EncouragementButton({ onSend, isLoading, size = 'sm' }: EncouragementButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [burst, setBurst] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSelect = (emoji: string) => {
    setIsOpen(false)
    setBurst(emoji)
    onSend(emoji)
    setTimeout(() => setBurst(null), 1200)
  }

  return (
    <div ref={ref} className="relative inline-block">
      {/* Burst animation */}
      <AnimatePresence>
        {burst && (
          <motion.div
            key="burst"
            initial={{ scale: 0.5, opacity: 1, y: 0 }}
            animate={{ scale: 2, opacity: 0, y: -30 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          >
            <span className={size === 'sm' ? 'text-lg' : 'text-2xl'}>{burst}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        disabled={isLoading}
        className={cn(
          'transition-all duration-150 active:scale-90',
          size === 'sm'
            ? 'text-lg hover:scale-110'
            : 'px-3 py-1.5 rounded-xl bg-puff-blush/50 hover:bg-puff-blush text-sm font-display font-semibold text-pink-600 flex items-center gap-1.5'
        )}
        title="Send encouragement"
      >
        {size === 'md' ? (
          <>
            <span>🌸</span>
            <span>Encourage</span>
          </>
        ) : (
          '🌸'
        )}
      </button>

      {/* Emoji picker */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-full mb-2 right-0 z-20 bg-white rounded-2xl shadow-soft-lg border border-puff-lavender/20 p-2"
          >
            <div className="grid grid-cols-4 gap-1">
              {EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => handleSelect(emoji)}
                  className="w-9 h-9 flex items-center justify-center text-xl rounded-xl hover:bg-puff-lavender/30 transition-all duration-100 hover:scale-110 active:scale-90"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
