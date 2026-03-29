import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const userId = session.user.id

  // Get all accepted friends
  const friendships = await prisma.friendship.findMany({
    where: {
      OR: [{ senderId: userId }, { receiverId: userId }],
      status: 'accepted',
    },
  })

  const friendIds = friendships.map((f) =>
    f.senderId === userId ? f.receiverId : f.senderId
  )

  if (friendIds.length === 0) {
    return NextResponse.json([])
  }

  const activities = await prisma.socialActivity.findMany({
    where: {
      userId: { in: friendIds },
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          avatar: {
            select: { name: true, animalType: true, bodyColor: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
    take: 50,
  })

  return NextResponse.json(activities)
}
