import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { subDays, startOfDay, endOfDay, format } from 'date-fns'
import { getCompanionComment } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const limit = parseInt(searchParams.get('limit') || '30')

  const startDate = startOfDay(subDays(new Date(), limit))

  const tasks = await prisma.task.findMany({
    where: {
      userId: session.user.id,
      date: {
        gte: startDate,
      },
    },
    orderBy: { date: 'desc' },
  })

  // Group tasks by date
  const grouped: Record<string, typeof tasks> = {}
  for (const task of tasks) {
    const key = format(task.date, 'yyyy-MM-dd')
    if (!grouped[key]) grouped[key] = []
    grouped[key].push(task)
  }

  // Build journal entries
  const entries = Object.entries(grouped)
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, dayTasks]) => {
      const completedCount = dayTasks.filter((t) => t.completed).length
      const totalCount = dayTasks.length
      const companionComment = getCompanionComment(completedCount, totalCount)

      return {
        date,
        tasks: dayTasks,
        completedCount,
        totalCount,
        companionComment,
      }
    })

  return NextResponse.json(entries)
}
