'use client'

import { useRouter } from 'next/navigation'
import { useAvatar, useSaveAvatar } from '@/hooks/useAvatar'
import AvatarCreator from '@/components/avatar/AvatarCreator'
import { AvatarConfig } from '@/types/avatar'

export default function CreateCompanionPage() {
  const router = useRouter()
  const { data: existingAvatar, isLoading } = useAvatar()
  const saveAvatar = useSaveAvatar()

  const handleSave = async (config: AvatarConfig) => {
    try {
      await saveAvatar.mutateAsync(config)
      router.push('/dashboard')
    } catch (error) {
      console.error('Failed to save avatar', error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full bg-puff-lavender/50 animate-pulse mx-auto mb-3" />
          <p className="text-sm font-body text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-display font-black text-gray-800">
          {existingAvatar ? '✏️ Edit Your Companion' : '✨ Create Your Companion'}
        </h1>
        <p className="text-gray-500 font-body text-sm mt-2">
          {existingAvatar
            ? 'Update your companion\'s look and feel'
            : 'Design a companion that feels like you. They\'ll be by your side every day.'}
        </p>
      </div>

      <AvatarCreator
        initialConfig={existingAvatar || undefined}
        onSave={handleSave}
        isLoading={saveAvatar.isPending}
      />

      {saveAvatar.isError && (
        <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3 text-center">
          <p className="text-sm text-red-600 font-body">
            {(saveAvatar.error as Error)?.message || 'Failed to save. Please try again.'}
          </p>
        </div>
      )}
    </div>
  )
}
