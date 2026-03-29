import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q')?.trim()

  if (!q || q.length < 2) {
    return NextResponse.json([])
  }

  // Find existing friendships
  const existingFriendships = await prisma.friendship.findMany({
    where: {
      OR: [{ senderId: session.user.id }, { receiverId: session.user.id }],
    },
    select: { senderId: true, receiverId: true },
  })

  const excludeIds = new Set([session.user.id])
  for (const f of existingFriendships) {
    excludeIds.add(f.senderId)
    excludeIds.add(f.receiverId)
  }

  const users = await prisma.user.findMany({
    where: {
      AND: [
        { id: { notIn: Array.from(excludeIds) } },
        {
          OR: [
            { email: { contains: q, mode: 'insensitive' } },
            { name: { contains: q, mode: 'insensitive' } },
          ],
        },
      ],
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: {
        select: { name: true, animalType: true, bodyColor: true },
      },
    },
    take: 10,
  })

  return NextResponse.json(users)
}
