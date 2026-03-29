import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, isToday as isTodayFns, isYesterday, parseISO } from 'date-fns'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'EEEE, MMMM d')
}

export function formatShortDate(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  return format(d, 'MMM d')
}

export function isToday(date: Date | string): boolean {
  const d = typeof date === 'string' ? parseISO(date) : date
  return isTodayFns(d)
}

const ENCOURAGEMENT_MESSAGES = [
  'One small step still counts 🌱',
  "I'm proud of you ✨",
  "You've done hard things before too 💪",
  'Look at you go! 🌟',
  'Every task is a tiny victory 🎉',
  'You showed up today, and that matters 🫂',
  'Rest is productive too 🌙',
  "You're doing better than you think 💛",
  'Small steps add up to something beautiful 🌸',
  'Keep going, I believe in you 🤍',
]

export function getEncouragementMessage(completedCount: number): string {
  const index = completedCount % ENCOURAGEMENT_MESSAGES.length
  return ENCOURAGEMENT_MESSAGES[index]
}

export function getDayLabel(date: Date | string): string {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (isTodayFns(d)) return 'Today'
  if (isYesterday(d)) return 'Yesterday'
  return formatDate(d)
}

export function getGreeting(name: string): string {
  const hour = new Date().getHours()
  if (hour < 12) return `Good morning, ${name}! ☀️`
  if (hour < 17) return `Good afternoon, ${name}! 🌤️`
  return `Good evening, ${name}! 🌙`
}

export function getCompanionComment(completedCount: number, totalCount: number): string {
  if (totalCount === 0) return "A fresh day ahead! What small step will you take? 🌱"
  const ratio = completedCount / totalCount
  if (ratio >= 1.0) return "You completed everything! What an amazing day! 🌟"
  if (ratio >= 0.8) return "Almost there — you're doing so well! 💫"
  if (ratio >= 0.5) return "Great progress today — more than halfway! ✨"
  if (ratio >= 0.25) return "You're making moves! Every checked box counts 🌸"
  if (completedCount > 0) return "You showed up and did something — that's everything 💛"
  return "Rest is okay too. Tomorrow is another gentle day 🌙"
}

export function timeAgo(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  const now = new Date()
  const seconds = Math.floor((now.getTime() - d.getTime()) / 1000)

  if (seconds < 60) return 'just now'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return `${days}d ago`
  return formatShortDate(d)
}
