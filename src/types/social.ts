export interface Friend {
  id: string
  name: string
  avatar?: {
    name: string
    animalType: string
    bodyColor: string
    expression: string
    accessory?: string | null
  }
}

export interface Friendship {
  id: string
  status: 'pending' | 'accepted' | 'rejected'
  friend: Friend
  isSender: boolean
}

export interface SocialActivity {
  id: string
  userId: string
  user: {
    name: string
    avatar?: {
      name: string
      animalType: string
      bodyColor: string
    }
  }
  type: string
  message: string
  createdAt: string
}

export interface Encouragement {
  id: string
  sender: Friend
  emoji: string
  message?: string
  createdAt: string
}
