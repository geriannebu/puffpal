import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { startOfDay, endOfDay, parseISO } from 'date-fns'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const dateParam = searchParams.get('date')

  let dateFilter: { gte: Date; lte: Date }
  if (dateParam) {
    const parsed = parseISO(dateParam)
    dateFilter = {
      gte: startOfDay(parsed),
      lte: endOfDay(parsed),
    }
  } else {
    const now = new Date()
    dateFilter = {
      gte: startOfDay(now),
      lte: endOfDay(now),
    }
  }

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
      date: dateFilter,
    },
    orderBy: { createdAt: 'asc' },
  })

  return NextResponse.json(tasks)
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { title, date } = await req.json()

    if (!title?.trim()) {
      return NextResponse.json({ error: 'Title is required' }, { status: 400 })
    }

    const taskDate = date ? parseISO(date) : new Date()

    const task = await prisma.task.create({
      data: {
        userId: session.user.id,
        title: title.trim(),
        date: startOfDay(taskDate),
      },
    })

    // Check if this is the first task of the day
    const existingTasks = await prisma.task.count({
      where: {
        userId: session.user.id,
        date: {
          gte: startOfDay(taskDate),
          lte: endOfDay(taskDate),
        },
      },
    })

    if (existingTasks === 1) {
      // First task of the day!
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { name: true },
      })
      await prisma.socialActivity.create({
        data: {
          userId: session.user.id,
          type: 'task_started',
          message: `${user?.name} started their day with a new task 🌱`,
        },
      })
    }

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    console.error('[tasks POST]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
