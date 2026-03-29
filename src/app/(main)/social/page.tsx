'use client'

import { useFriends, useActivityFeed, useSendFriendRequest, useRespondToFriendRequest, useSendEncouragement } from '@/hooks/useSocial'
import FriendsList from '@/components/social/FriendsList'
import ActivityFeed from '@/components/social/ActivityFeed'
import { Card } from '@/components/ui/Card'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export default function SocialPage() {
  const { data: friendships = [], isLoading: friendsLoading } = useFriends()
  const { data: activities = [], isLoading: activityLoading } = useActivityFeed()
  const sendFriendRequest = useSendFriendRequest()
  const respondToRequest = useRespondToFriendRequest()
  const sendEncouragement = useSendEncouragement()
  const [activeTab, setActiveTab] = useState<'friends' | 'activity'>('activity')

  const pendingCount = friendships.filter((f) => f.status === 'pending' && !f.isSender).length

  return (
    <div className="p-5 md:p-7 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-display font-black text-gray-800">Your Circle 🌿</h1>
        <p className="text-gray-500 font-body text-sm mt-1">
          Gentle accountability with people you trust.
        </p>
      </div>

      {/* Mobile tabs */}
      <div className="flex gap-2 mb-5 md:hidden">
        {(['activity', 'friends'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'flex-1 py-2.5 rounded-xl text-sm font-display font-semibold transition-all',
              activeTab === tab
                ? 'bg-puff-purple-400 text-white'
                : 'bg-white text-gray-500 border border-puff-lavender/20'
            )}
          >
            {tab === 'activity' ? 'Activity' : (
              <span className="flex items-center justify-center gap-1.5">
                Friends
                {pendingCount > 0 && (
                  <span className="w-4 h-4 bg-puff-blush text-pink-700 rounded-full text-xs flex items-center justify-center font-bold">
                    {pendingCount}
                  </span>
                )}
              </span>
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Activity Feed */}
        <Card
          className={cn('md:block', activeTab !== 'activity' && 'hidden')}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-bold text-gray-800">Activity Feed</h2>
            <span className="text-xs font-body text-gray-400">From your friends</span>
          </div>
          <ActivityFeed
            activities={activities}
            onEncourage={(receiverId, emoji, activityId) => {
              sendEncouragement.mutate({ receiverId, emoji, activityId })
            }}
            isLoading={activityLoading}
          />
        </Card>

        {/* Friends List */}
        <Card
          className={cn('md:block', activeTab !== 'friends' && 'hidden')}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-display font-bold text-gray-800">Friends</h2>
            {pendingCount > 0 && (
              <span className="text-xs font-display font-semibold text-puff-purple-500 bg-puff-lavender/40 px-2 py-0.5 rounded-full">
                {pendingCount} new
              </span>
            )}
          </div>
          <FriendsList
            friendships={friendships}
            onSendRequest={async (email) => {
              await sendFriendRequest.mutateAsync(email)
            }}
            onAccept={(id) => respondToRequest.mutate({ friendshipId: id, action: 'accept' })}
            onDecline={(id) => respondToRequest.mutate({ friendshipId: id, action: 'decline' })}
            onEncourage={(receiverId, emoji) => sendEncouragement.mutate({ receiverId, emoji })}
            isLoading={friendsLoading || respondToRequest.isPending}
          />
        </Card>
      </div>
    </div>
  )
}
