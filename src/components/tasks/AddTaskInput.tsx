'use client'

import { useState, KeyboardEvent } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AddTaskInputProps {
  onAdd: (title: string) => void
  isLoading?: boolean
  placeholder?: string
}

export default function AddTaskInput({ onAdd, isLoading, placeholder }: AddTaskInputProps) {
  const [value, setValue] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = () => {
    const trimmed = value.trim()
    if (!trimmed || isLoading) return
    onAdd(trimmed)
    setValue('')
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-xl border-2 transition-all duration-200 bg-white px-3 py-2',
        focused
          ? 'border-puff-purple-400 shadow-puff'
          : 'border-puff-lavender/30 hover:border-puff-lavender'
      )}
    >
      {/* Plus icon */}
      <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-puff-lavender/50 text-puff-purple-500">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-3.5 h-3.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder || 'Add a small task... 🌱'}
        className="flex-1 bg-transparent text-sm font-body text-gray-700 placeholder:text-gray-400 outline-none"
        disabled={isLoading}
        maxLength={200}
      />

      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={handleSubmit}
        disabled={!value.trim() || isLoading}
        className={cn(
          'flex-shrink-0 px-3 py-1 rounded-lg text-xs font-display font-semibold transition-all duration-150',
          value.trim()
            ? 'bg-puff-purple-400 text-white hover:bg-puff-purple-500'
            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
        )}
      >
        {isLoading ? (
          <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : (
          'Add'
        )}
      </motion.button>
    </div>
  )
}
