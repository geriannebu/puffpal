import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Friendship, SocialActivity } from '@/types/social'

const FRIENDS_KEY = 'friends'
const ACTIVITY_KEY = 'social-activity'

async function fetchFriends(): Promise<Friendship[]> {
  const res = await fetch('/api/social/friends')
  if (!res.ok) throw new Error('Failed to fetch friends')
  return res.json()
}

async function fetchActivityFeed(): Promise<SocialActivity[]> {
  const res = await fetch('/api/social/activity')
  if (!res.ok) throw new Error('Failed to fetch activity')
  return res.json()
}

export function useFriends() {
  return useQuery({
    queryKey: [FRIENDS_KEY],
    queryFn: fetchFriends,
  })
}

export function useActivityFeed() {
  return useQuery({
    queryKey: [ACTIVITY_KEY],
    queryFn: fetchActivityFeed,
    refetchInterval: 60 * 1000, // refresh every minute
  })
}

export function useSendFriendRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (email: string) => {
      const res = await fetch('/api/social/friends', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to send friend request')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FRIENDS_KEY] })
    },
  })
}

export function useRespondToFriendRequest() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ friendshipId, action }: { friendshipId: string; action: 'accept' | 'decline' }) => {
      const res = await fetch('/api/social/friends', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ friendshipId, action }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to respond to request')
      }
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FRIENDS_KEY] })
    },
  })
}

export function useSendEncouragement() {
  return useMutation({
    mutationFn: async ({
      receiverId,
      emoji,
      activityId,
      message,
    }: {
      receiverId: string
      emoji: string
      activityId?: string
      message?: string
    }) => {
      const res = await fetch('/api/social/encourage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ receiverId, emoji, activityId, message }),
      })
      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error || 'Failed to send encouragement')
      }
      return res.json()
    },
  })
}
