import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const avatar = await prisma.avatar.findUnique({
    where: { userId: session.user.id },
  })

  if (!avatar) {
    return NextResponse.json({ error: 'No avatar found' }, { status: 404 })
  }

  return NextResponse.json(avatar)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { name, animalType, bodyColor, earVariant, expression, accessory } = await req.json()

    if (!name?.trim() || !animalType || !bodyColor) {
      return NextResponse.json({ error: 'Name, animal type and body color are required' }, { status: 400 })
    }

    const avatar = await prisma.avatar.upsert({
      where: { userId: session.user.id },
      create: {
        userId: session.user.id,
        name: name.trim(),
        animalType,
        bodyColor,
        earVariant: earVariant || 'classic',
        expression: expression || 'happy',
        accessory: accessory || null,
      },
      update: {
        name: name.trim(),
        animalType,
        bodyColor,
        earVariant: earVariant || 'classic',
        expression: expression || 'happy',
        accessory: accessory || null,
      },
    })

    return NextResponse.json(avatar)
  } catch (error) {
    console.error('[avatar POST]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
