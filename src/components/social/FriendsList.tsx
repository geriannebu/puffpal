'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Friendship } from '@/types/social'
import FriendCard from './FriendCard'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'

interface FriendsListProps {
  friendships: Friendship[]
  onSendRequest: (email: string) => Promise<void>
  onAccept: (id: string) => void
  onDecline: (id: string) => void
  onEncourage: (receiverId: string, emoji: string) => void
  isLoading?: boolean
}

export default function FriendsList({
  friendships,
  onSendRequest,
  onAccept,
  onDecline,
  onEncourage,
  isLoading,
}: FriendsListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const accepted = friendships.filter((f) => f.status === 'accepted')
  const pendingReceived = friendships.filter((f) => f.status === 'pending' && !f.isSender)
  const pendingSent = friendships.filter((f) => f.status === 'pending' && f.isSender)

  const handleSendRequest = async () => {
    if (!email.trim()) return
    setError('')
    setSuccess('')
    setIsSending(true)
    try {
      await onSendRequest(email.trim())
      setSuccess('Friend request sent! 🌸')
      setEmail('')
      setTimeout(() => {
        setIsModalOpen(false)
        setSuccess('')
      }, 1500)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <div className="space-y-5">
      {/* Pending received */}
      {pendingReceived.length > 0 && (
        <section>
          <h3 className="text-xs font-display font-bold text-puff-purple-600 uppercase tracking-wide mb-2">
            New Requests ({pendingReceived.length})
          </h3>
          <div className="space-y-2">
            {pendingReceived.map((f) => (
              <FriendCard
                key={f.id}
                friendship={f}
                onAccept={onAccept}
                onDecline={onDecline}
                isLoading={isLoading}
              />
            ))}
          </div>
        </section>
      )}

      {/* Friends */}
      <section>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-display font-bold text-gray-500 uppercase tracking-wide">
            Friends ({accepted.length})
          </h3>
          <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(true)}>
            + Add Friend
          </Button>
        </div>

        {accepted.length > 0 ? (
          <div className="space-y-2">
            {accepted.map((f) => (
              <FriendCard
                key={f.id}
                friendship={f}
                onEncourage={onEncourage}
                isLoading={isLoading}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center py-8 text-center"
          >
            <div className="text-3xl mb-2">🌱</div>
            <p className="text-sm font-body text-gray-400">No friends yet</p>
            <p className="text-xs text-gray-300 mt-1">Find someone to share the journey with</p>
          </motion.div>
        )}
      </section>

      {/* Pending sent */}
      {pendingSent.length > 0 && (
        <section>
          <h3 className="text-xs font-display font-bold text-gray-400 uppercase tracking-wide mb-2">
            Sent Requests
          </h3>
          <div className="space-y-2">
            {pendingSent.map((f) => (
              <FriendCard key={f.id} friendship={f} />
            ))}
          </div>
        </section>
      )}

      {/* Add friend modal */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setError(''); setSuccess('') }} title="Add a Friend">
        <div className="space-y-4">
          <p className="text-sm font-body text-gray-500">
            Enter your friend's email address to send them a connection request.
          </p>

          <Input
            label="Email address"
            type="email"
            placeholder="friend@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendRequest()}
            error={error}
            autoFocus
          />

          {success && (
            <p className="text-sm text-emerald-600 font-body text-center">{success}</p>
          )}

          <Button
            className="w-full"
            onClick={handleSendRequest}
            isLoading={isSending}
            disabled={!email.trim()}
          >
            Send Friend Request 🌸
          </Button>
        </div>
      </Modal>
    </div>
  )
}
