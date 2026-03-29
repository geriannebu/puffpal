import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { AvatarConfig } from '@/types/avatar'

const AVATAR_KEY = 'avatar'

async function fetchAvatar(): Promise<AvatarConfig | null> {
  const res = await fetch('/api/avatar')
  if (res.status === 404) return null
  if (!res.ok) throw new Error('Failed to fetch avatar')
  return res.json()
}

export function useAvatar() {
  return useQuery({
    queryKey: [AVATAR_KEY],
    queryFn: fetchAvatar,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useSaveAvatar() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (config: AvatarConfig) => {
      const res = await fetch('/api/avatar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to save avatar')
      }
      return res.json() as Promise<AvatarConfig>
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [AVATAR_KEY] })
    },
  })
}
