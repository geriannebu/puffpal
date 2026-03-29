import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'purple' | 'pink' | 'green' | 'yellow' | 'gray'
  size?: 'sm' | 'md'
}

export function Badge({ className, variant = 'purple', size = 'md', children, ...props }: BadgeProps) {
  const variants = {
    purple: 'bg-puff-lavender text-puff-purple-700',
    pink: 'bg-puff-blush text-pink-700',
    green: 'bg-puff-mint text-emerald-700',
    yellow: 'bg-puff-peach text-amber-700',
    gray: 'bg-gray-100 text-gray-600',
  }

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-display font-semibold',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
