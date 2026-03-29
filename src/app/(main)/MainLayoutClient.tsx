'use client'

import { usePathname } from 'next/navigation'
import Sidebar from '@/components/layout/Sidebar'
import Header from '@/components/layout/Header'
import FloatingCompanion from '@/components/companion/FloatingCompanion'
import { AvatarConfig } from '@/types/avatar'
import { useTasks } from '@/hooks/useTasks'

interface MainLayoutClientProps {
  children: React.ReactNode
  avatarData?: Partial<AvatarConfig>
}

export default function MainLayoutClient({ children, avatarData }: MainLayoutClientProps) {
  const pathname = usePathname()
  const { data: tasks = [] } = useTasks()

  // Show floating companion on dashboard and journal
  const showFloating = pathname === '/dashboard' || pathname === '/journal'

  return (
    <div className="min-h-screen bg-puff-warm flex">
      <Sidebar avatar={avatarData} />

      <div className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <Header avatar={avatarData} />

        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {showFloating && avatarData && (
        <FloatingCompanion avatar={avatarData} tasks={tasks} />
      )}
    </div>
  )
}
