'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { signOut, useSession } from 'next-auth/react'
import { motion, AnimatePresence } from 'framer-motion'
import { AvatarConfig } from '@/types/avatar'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import { cn } from '@/lib/utils'

interface HeaderProps {
  avatar?: Partial<AvatarConfig>
}

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', emoji: '🏠' },
  { href: '/journal', label: 'Journal', emoji: '📖' },
  { href: '/social', label: 'Social', emoji: '🌿' },
  { href: '/companion', label: 'Companion Mode', emoji: '✨' },
  { href: '/create-companion', label: 'Edit Companion', emoji: '🐾' },
]

export default function Header({ avatar }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const { data: session } = useSession()

  return (
    <>
      <header className="lg:hidden bg-white border-b border-puff-lavender/20 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
        {/* Logo */}
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-puff-purple-400 to-puff-blush flex items-center justify-center">
            <span className="text-white text-sm">🐾</span>
          </div>
          <span className="text-lg font-display font-black text-gray-800">PuffPal</span>
        </Link>

        {/* Right side: avatar + hamburger */}
        <div className="flex items-center gap-3">
          {avatar?.animalType && (
            <Link href="/create-companion">
              <AvatarDisplay avatar={avatar} size={32} />
            </Link>
          )}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="w-9 h-9 flex flex-col items-center justify-center gap-1 rounded-xl hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="w-5 h-0.5 bg-gray-600 block transition-all"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-5 h-0.5 bg-gray-600 block transition-all"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
              className="w-5 h-0.5 bg-gray-600 block transition-all"
            />
          </button>
        </div>
      </header>

      {/* Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/10 z-40 lg:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.1, duration: 0.3 }}
              className="fixed right-0 top-0 h-full w-64 bg-white shadow-soft-lg z-50 lg:hidden flex flex-col py-6 px-4"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-lg font-display font-black text-gray-800">Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-gray-100 text-gray-400"
                >
                  ✕
                </button>
              </div>

              <div className="flex-1 space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-display font-semibold transition-all',
                        isActive
                          ? 'bg-puff-lavender/50 text-puff-purple-600'
                          : 'text-gray-500 hover:bg-puff-cream'
                      )}
                    >
                      <span>{item.emoji}</span>
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </div>

              <div className="border-t border-puff-lavender/20 pt-4">
                <p className="px-3 text-sm font-display font-semibold text-gray-700 mb-2">
                  {session?.user?.name}
                </p>
                <button
                  onClick={() => signOut({ callbackUrl: '/login' })}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-body text-gray-400 hover:text-red-400 hover:bg-red-50 transition-all"
                >
                  Sign out
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
