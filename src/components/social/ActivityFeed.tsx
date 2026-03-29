'use client'

import { motion } from 'framer-motion'
import { SocialActivity } from '@/types/social'
import { timeAgo } from '@/lib/utils'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import EncouragementButton from './EncouragementButton'

interface ActivityFeedProps {
  activities: SocialActivity[]
  onEncourage?: (receiverId: string, emoji: string, activityId: string) => void
  isLoading?: boolean
}

export default function ActivityFeed({ activities, onEncourage, isLoading }: ActivityFeedProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-start gap-3 p-3 animate-pulse">
            <div className="w-10 h-10 rounded-full bg-gray-200 flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded-full w-3/4" />
              <div className="h-3 bg-gray-100 rounded-full w-1/4" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (activities.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-4xl mb-3">🌿</div>
        <p className="text-sm font-display font-semibold text-gray-500">No activities yet</p>
        <p className="text-xs text-gray-400 mt-1 font-body">Your friends' adventures will appear here</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {activities.map((activity, i) => {
        const avatarPreview = activity.user.avatar
          ? {
              animalType: activity.user.avatar.animalType as any,
              bodyColor: activity.user.avatar.bodyColor,
              name: activity.user.avatar.name,
            }
          : undefined

        return (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-start gap-3 p-3 rounded-xl hover:bg-puff-cream/40 transition-colors duration-150"
          >
            {/* Avatar */}
            <div className="flex-shrink-0">
              {avatarPreview ? (
                <AvatarDisplay avatar={avatarPreview} size={40} />
              ) : (
                <div className="w-10 h-10 rounded-full bg-puff-lavender/30 flex items-center justify-center font-display font-bold text-puff-purple-400">
                  {activity.user.name[0]}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-body text-gray-700 leading-relaxed">{activity.message}</p>
              <p className="text-xs text-gray-400 mt-0.5 font-body">{timeAgo(activity.createdAt)}</p>
            </div>

            {/* Encourage */}
            {onEncourage && (
              <div className="flex-shrink-0">
                <EncouragementButton
                  onSend={(emoji) => onEncourage(activity.userId, emoji, activity.id)}
                  size="sm"
                />
              </div>
            )}
          </motion.div>
        )
      })}
    </div>
  )
}
