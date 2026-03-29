import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { startOfDay, endOfDay } from 'date-fns'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const { title, completed } = await req.json()
    const taskId = params.id

    // Verify ownership
    const existing = await prisma.task.findUnique({ where: { id: taskId } })
    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const updateData: any = {}
    if (title !== undefined) updateData.title = title.trim()
    if (completed !== undefined) {
      updateData.completed = completed
      updateData.completedAt = completed ? new Date() : null
    }

    const task = await prisma.task.update({
      where: { id: taskId },
      data: updateData,
    })

    // Create social activity when a task is completed
    if (completed === true) {
      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { name: true },
      })

      await prisma.socialActivity.create({
        data: {
          userId: session.user.id,
          type: 'task_completed',
          message: `${user?.name} completed "${task.title}" ✨`,
          taskId: task.id,
        },
      })

      // Check if this is the 5th completed task today
      const todayCompletedCount = await prisma.task.count({
        where: {
          userId: session.user.id,
          completed: true,
          date: {
            gte: startOfDay(task.date),
            lte: endOfDay(task.date),
          },
        },
      })

      if (todayCompletedCount === 5) {
        await prisma.socialActivity.create({
          data: {
            userId: session.user.id,
            type: 'tasks_summary',
            message: `${user?.name} just hit 5 tasks completed today! 🌟 On a roll!`,
            metadata: { completedCount: 5 },
          },
        })
      }

      // Check for all tasks done
      const totalToday = await prisma.task.count({
        where: {
          userId: session.user.id,
          date: {
            gte: startOfDay(task.date),
            lte: endOfDay(task.date),
          },
        },
      })

      if (todayCompletedCount === totalToday && totalToday > 0) {
        await prisma.socialActivity.create({
          data: {
            userId: session.user.id,
            type: 'tasks_summary',
            message: `${user?.name} completed ALL their tasks today! 🎉 Amazing!`,
            metadata: { completedAll: true, totalCount: totalToday },
          },
        })
      }
    }

    return NextResponse.json(task)
  } catch (error) {
    console.error('[tasks PATCH]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const taskId = params.id

    const existing = await prisma.task.findUnique({ where: { id: taskId } })
    if (!existing || existing.userId !== session.user.id) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    await prisma.task.delete({ where: { id: taskId } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[tasks DELETE]', error)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
