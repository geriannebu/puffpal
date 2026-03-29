'use client'

import { useAvatar } from '@/hooks/useAvatar'
import { useTasks } from '@/hooks/useTasks'
import FloatingCompanion from '@/components/companion/FloatingCompanion'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import { Card } from '@/components/ui/Card'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import { differenceInDays } from 'date-fns'

export default function CompanionPage() {
  const { data: avatar } = useAvatar()
  const { data: tasks = [] } = useTasks()

  const daysTogether = avatar?.id
    ? differenceInDays(new Date(), new Date((avatar as any).createdAt || new Date()))
    : 0

  return (
    <div className="p-5 md:p-7 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-black text-gray-800">Companion Mode ✨</h1>
        <p className="text-gray-500 font-body text-sm mt-1">
          A preview of your desktop companion.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Demo desktop area */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-puff-sky/30 to-puff-mint/30 rounded-3xl p-6 border-2 border-dashed border-puff-lavender/40 min-h-[400px] relative overflow-hidden">
            {/* Mock desktop elements */}
            <div className="space-y-2 opacity-40 pointer-events-none select-none">
              <div className="h-5 bg-white/60 rounded-lg w-3/4" />
              <div className="h-4 bg-white/40 rounded-lg w-1/2" />
              <div className="h-4 bg-white/40 rounded-lg w-2/3" />
              <div className="h-20 bg-white/30 rounded-xl mt-4" />
              <div className="h-4 bg-white/40 rounded-lg w-1/3" />
              <div className="h-4 bg-white/40 rounded-lg w-1/2" />
            </div>

            <p className="text-center text-xs font-body text-gray-400 mt-6 italic">
              Your virtual desktop canvas
            </p>

            {/* Floating companion contained within */}
            {avatar && (
              <FloatingCompanion
                avatar={avatar}
                tasks={tasks}
                contained={true}
              />
            )}

            {!avatar && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl mb-3">🐾</div>
                  <p className="text-sm font-display font-semibold text-gray-500">No companion yet</p>
                  <Link href="/create-companion" className="text-xs text-puff-purple-500 hover:underline mt-1 block">
                    Create one →
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="mt-4 bg-white rounded-2xl p-4 border border-puff-lavender/20">
            <p className="text-sm font-display font-semibold text-gray-700 mb-2">How it works</p>
            <ul className="space-y-1.5 text-xs font-body text-gray-500">
              <li className="flex items-center gap-2">
                <span className="text-puff-purple-400">→</span>
                Drag your companion anywhere on the canvas
              </li>
              <li className="flex items-center gap-2">
                <span className="text-puff-purple-400">→</span>
                Click your companion to see today's tasks
              </li>
              <li className="flex items-center gap-2">
                <span className="text-puff-purple-400">→</span>
                Your companion gently bounces to remind you they're there
              </li>
            </ul>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-4">
          {/* Companion stats */}
          {avatar && (
            <Card>
              <div className="flex justify-center mb-4">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
                >
                  <AvatarDisplay avatar={avatar} size={100} />
                </motion.div>
              </div>

              <div className="text-center mb-4">
                <p className="text-base font-display font-bold text-gray-800">{avatar.name}</p>
                <p className="text-xs text-gray-400 font-body">Your faithful companion</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-body text-gray-500">Animal</span>
                  <span className="font-display font-semibold text-gray-700 capitalize">{avatar.animalType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-gray-500">Mood</span>
                  <span className="font-display font-semibold text-gray-700 capitalize">{avatar.expression}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-gray-500">Days together</span>
                  <span className="font-display font-semibold text-puff-purple-500">{daysTogether || 1}</span>
                </div>
              </div>

              <Link
                href="/create-companion"
                className="block text-center mt-4 text-xs font-display font-semibold text-puff-purple-500 hover:text-puff-purple-600 bg-puff-lavender/30 px-4 py-2 rounded-xl transition-colors"
              >
                Edit Companion ✏️
              </Link>
            </Card>
          )}

          {/* Coming soon */}
          <Card className="bg-gradient-to-br from-puff-lavender/30 to-puff-cream">
            <div className="text-center">
              <div className="text-2xl mb-2">🖥️</div>
              <p className="text-sm font-display font-bold text-gray-700 mb-1">Desktop App</p>
              <p className="text-xs font-body text-gray-400 leading-relaxed mb-3">
                A native desktop app (Electron/Tauri) that lets your companion live on your real desktop — always visible, always cheering you on.
              </p>
              <span className="inline-block bg-puff-lavender/50 text-puff-purple-600 text-xs font-display font-semibold px-3 py-1 rounded-full">
                Coming soon 🌸
              </span>
            </div>
          </Card>

          {/* Roadmap */}
          <Card padding="sm">
            <p className="text-xs font-display font-bold text-gray-600 mb-3 uppercase tracking-wide">Roadmap</p>
            <div className="space-y-2">
              {[
                '🖥️ Desktop App (Electron/Tauri)',
                '🌱 Companion Evolution System',
                '📅 Calendar Integration',
                '👫 Companion Visits',
                '🎀 Accessories Unlock System',
                '📱 Mobile App',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-puff-lavender flex-shrink-0" />
                  <p className="text-xs font-body text-gray-500">{item}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
