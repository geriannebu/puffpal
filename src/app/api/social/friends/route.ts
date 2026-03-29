import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const userId = session.user.id

  const friendships = await prisma.friendship.findMany({
    where: {
      OR: [{ senderId: userId }, { receiverId: userId }],
      status: { in: ['pending', 'accepted'] },
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          avatar: {
            select: { name: true, animalType: true, bodyColor: true, expression: true, accessory: true },
          },
        },
      },
      receiver: {
        select: {
          id: true,
          name: true,
          avatar: {
            select: { name: true, animalType: true, bodyColor: true, expression: true, accessory: true },
          },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  })

  const formatted = friendships.map((f) => {
    const isSender = f.senderId === userId
    const friend = isSender ? f.receiver : f.sender
    return {
      id: f.id,
      status: f.status,
      isSender,
      friend: {
        id: friend.id,
        name: friend.name,
        avatar: friend.avatar,
      },
    }
  })

  return NextResponse.json(formatted)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { email } = await req.json()

    if (!email?.trim()) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    const targetUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    })

    if (!targetUser) {
      return NextResponse.json({ error: 'No user found with that email' }, { status: 404 })
    }

    if (targetUser.id === session.user.id) {
      return NextResponse.json({ error: "You can't add yourself" }, { status: 400 })
    }

    // Check for existing friendship
    const existing = await prisma.friendship.findFirst({
      where: {
        OR: [
          { senderId: session.user.id, receiverId: targetUser.id },
          { senderId: targetUser.id, receiverId: session.user.id },
        ],
      },
    })

    if (existing) {
      if (existing.status === 'accepted') {
        return NextResponse.json({ error: "You're already friends!" }, { status: 409 })
      }
      if (existing.status === 'pending') {
        return NextResponse.json({ error: 'A friend request already exists' }, { status: 409 })
      }
    }

    const friendship = await prisma.friendship.create({
      data: {
        senderId: session.user.id,
        receiverId: targetUser.id,
        status: 'pending',
      },
    })

    return NextResponse.json(friendship, { status: 201 })
  } catch (error) {
    console.error('[friends POST]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { friendshipId, action } = await req.json()

    if (!friendshipId || !action) {
      return NextResponse.json({ error: 'friendshipId and action are required' }, { status: 400 })
    }

    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    })

    if (!friendship || friendship.receiverId !== session.user.id) {
      return NextResponse.json({ error: 'Not found or unauthorized' }, { status: 404 })
    }

    if (action === 'accept') {
      const updated = await prisma.friendship.update({
        where: { id: friendshipId },
        data: { status: 'accepted' },
      })
      return NextResponse.json(updated)
    } else if (action === 'decline') {
      await prisma.friendship.delete({ where: { id: friendshipId } })
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
  } catch (error) {
    console.error('[friends PATCH]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
