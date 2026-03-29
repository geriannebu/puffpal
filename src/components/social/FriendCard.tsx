'use client'

import { motion } from 'framer-motion'
import AvatarDisplay from '@/components/avatar/AvatarDisplay'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import EncouragementButton from './EncouragementButton'
import { Friendship } from '@/types/social'

interface FriendCardProps {
  friendship: Friendship
  onAccept?: (id: string) => void
  onDecline?: (id: string) => void
  onEncourage?: (receiverId: string, emoji: string) => void
  isLoading?: boolean
}

export default function FriendCard({
  friendship,
  onAccept,
  onDecline,
  onEncourage,
  isLoading,
}: FriendCardProps) {
  const { friend, status, isSender } = friendship

  const avatarPreview = friend.avatar
    ? {
        animalType: friend.avatar.animalType as any,
        bodyColor: friend.avatar.bodyColor,
        expression: friend.avatar.expression as any,
        accessory: (friend.avatar.accessory as any) || null,
        name: friend.avatar.name,
      }
    : undefined

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-3 p-3 rounded-xl bg-white border border-puff-lavender/20 hover:border-puff-lavender/40 transition-all duration-200"
    >
      {/* Avatar */}
      <div className="flex-shrink-0">
        {avatarPreview ? (
          <AvatarDisplay avatar={avatarPreview} size={56} />
        ) : (
          <div className="w-14 h-14 rounded-full bg-puff-lavender/30 flex items-center justify-center text-xl font-display font-bold text-puff-purple-400">
            {friend.name[0]}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-display font-bold text-gray-800 truncate">{friend.name}</p>
        {friend.avatar?.name && (
          <p className="text-xs text-gray-400 font-body truncate">
            with {friend.avatar.name}
          </p>
        )}

        {status === 'pending' && (
          <Badge variant={isSender ? 'gray' : 'purple'} size="sm" className="mt-1">
            {isSender ? 'Request sent' : 'Wants to connect'}
          </Badge>
        )}
      </div>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-2">
        {status === 'accepted' && onEncourage && (
          <EncouragementButton
            onSend={(emoji) => onEncourage(friend.id, emoji)}
            isLoading={isLoading}
            size="sm"
          />
        )}

        {status === 'pending' && !isSender && onAccept && onDecline && (
          <div className="flex gap-1">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onAccept(friendship.id)}
              isLoading={isLoading}
            >
              Accept
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onDecline(friendship.id)}
            >
              Decline
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  )
}
