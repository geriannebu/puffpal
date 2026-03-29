import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { receiverId, emoji, activityId, message } = await req.json()

    if (!receiverId || !emoji) {
      return NextResponse.json({ error: 'receiverId and emoji are required' }, { status: 400 })
    }

    if (receiverId === session.user.id) {
      return NextResponse.json({ error: "You can't encourage yourself" }, { status: 400 })
    }

    const encouragement = await prisma.encouragement.create({
      data: {
        senderId: session.user.id,
        receiverId,
        emoji,
        message: message || null,
        activityId: activityId || null,
      },
    })

    return NextResponse.json(encouragement, { status: 201 })
  } catch (error) {
    console.error('[encourage POST]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
