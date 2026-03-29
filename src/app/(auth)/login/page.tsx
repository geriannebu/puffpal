'use client'

import { useState, FormEvent } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!email || !password) return

    setError('')
    setIsLoading(true)

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error === 'CredentialsSignin' ? 'Invalid email or password' : result.error)
      } else {
        router.push('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-puff-cream via-white to-puff-lavender/30 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-puff-purple-400 to-puff-blush flex items-center justify-center shadow-puff group-hover:scale-105 transition-transform">
              <span className="text-white text-lg">🐾</span>
            </div>
            <span className="text-2xl font-display font-black text-gray-800">PuffPal</span>
          </Link>
          <p className="mt-3 text-gray-500 font-body text-sm">Welcome back! Your companion missed you 🌸</p>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-3xl shadow-soft border border-puff-lavender/20 p-7">
          <h1 className="text-xl font-display font-bold text-gray-800 mb-5">Sign In</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                <p className="text-sm text-red-600 font-body">{error}</p>
              </div>
            )}

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Sign In ✨
            </Button>
          </form>

          <p className="text-center text-sm font-body text-gray-500 mt-5">
            No account yet?{' '}
            <Link href="/signup" className="text-puff-purple-500 font-semibold hover:underline">
              Create one
            </Link>
          </p>

          {/* Demo hint */}
          <div className="mt-4 bg-puff-lavender/20 rounded-xl p-3">
            <p className="text-xs font-body text-gray-500 text-center">
              Try demo: <span className="font-semibold text-puff-purple-600">demo@puffpal.app</span> / <span className="font-semibold">password123</span>
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
