import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌸 Seeding PuffPal database...')

  // Clean existing data
  await prisma.encouragement.deleteMany()
  await prisma.socialActivity.deleteMany()
  await prisma.friendship.deleteMany()
  await prisma.task.deleteMany()
  await prisma.avatar.deleteMany()
  await prisma.user.deleteMany()

  const hashedPassword = await bcrypt.hash('password123', 12)

  // Create demo user
  const demo = await prisma.user.create({
    data: {
      email: 'demo@puffpal.app',
      name: 'Alex',
      password: hashedPassword,
    },
  })

  // Create luna user
  const luna = await prisma.user.create({
    data: {
      email: 'luna@puffpal.app',
      name: 'Luna',
      password: hashedPassword,
    },
  })

  // Create mochi user
  const mochi = await prisma.user.create({
    data: {
      email: 'mochi@puffpal.app',
      name: 'Mochi',
      password: hashedPassword,
    },
  })

  // Avatars
  await prisma.avatar.create({
    data: {
      userId: demo.id,
      name: 'Biscuit',
      animalType: 'cat',
      bodyColor: '#F5E6D3',
      earVariant: 'classic',
      expression: 'happy',
      accessory: 'bow',
    },
  })

  await prisma.avatar.create({
    data: {
      userId: luna.id,
      name: 'Snowdrop',
      animalType: 'rabbit',
      bodyColor: '#F5F5F5',
      earVariant: 'fluffy',
      expression: 'cozy',
      accessory: 'flower_crown',
    },
  })

  await prisma.avatar.create({
    data: {
      userId: mochi.id,
      name: 'Pudding',
      animalType: 'capybara',
      bodyColor: '#C8A87E',
      earVariant: 'classic',
      expression: 'happy',
      accessory: 'scarf',
    },
  })

  // Today's date (start of day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Yesterday
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  // Demo tasks (today)
  const demoTodayTasks = await Promise.all([
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Review morning emails',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Write 200 words of the essay',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Take a 10-minute walk',
        completed: false,
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Drink 8 glasses of water',
        completed: false,
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Call mom',
        completed: false,
        date: today,
      },
    }),
  ])

  // Demo tasks (yesterday)
  await Promise.all([
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Read for 30 minutes',
        completed: true,
        completedAt: yesterday,
        date: yesterday,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Plan the week ahead',
        completed: true,
        completedAt: yesterday,
        date: yesterday,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Tidy up the desk',
        completed: true,
        completedAt: yesterday,
        date: yesterday,
      },
    }),
    prisma.task.create({
      data: {
        userId: demo.id,
        title: 'Practice guitar for 15 minutes',
        completed: false,
        date: yesterday,
      },
    }),
  ])

  // Luna tasks (today)
  await Promise.all([
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Morning yoga flow',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Finish the design mockup',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Meal prep for the week',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Water the plants',
        completed: false,
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Reply to all messages',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: luna.id,
        title: 'Journaling session',
        completed: false,
        date: today,
      },
    }),
  ])

  // Mochi tasks (today)
  await Promise.all([
    prisma.task.create({
      data: {
        userId: mochi.id,
        title: 'Study for 2 hours',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: mochi.id,
        title: 'Make flash cards',
        completed: true,
        completedAt: new Date(),
        date: today,
      },
    }),
    prisma.task.create({
      data: {
        userId: mochi.id,
        title: 'Cook a real meal',
        completed: false,
        date: today,
      },
    }),
  ])

  // Friendships (all accepted)
  const friendship1 = await prisma.friendship.create({
    data: {
      senderId: demo.id,
      receiverId: luna.id,
      status: 'accepted',
    },
  })

  const friendship2 = await prisma.friendship.create({
    data: {
      senderId: demo.id,
      receiverId: mochi.id,
      status: 'accepted',
    },
  })

  const _friendship3 = await prisma.friendship.create({
    data: {
      senderId: luna.id,
      receiverId: mochi.id,
      status: 'accepted',
    },
  })

  // Social activities
  await prisma.socialActivity.create({
    data: {
      userId: luna.id,
      type: 'task_completed',
      message: 'Luna completed "Morning yoga flow" ✨',
      taskId: null,
    },
  })

  await prisma.socialActivity.create({
    data: {
      userId: luna.id,
      type: 'task_completed',
      message: 'Luna completed "Finish the design mockup" 🎉',
      taskId: null,
    },
  })

  await prisma.socialActivity.create({
    data: {
      userId: mochi.id,
      type: 'task_completed',
      message: 'Mochi completed "Study for 2 hours" 📚',
      taskId: null,
    },
  })

  await prisma.socialActivity.create({
    data: {
      userId: luna.id,
      type: 'tasks_summary',
      message: 'Luna crushed it today — completed 4 out of 6 tasks! 🌟',
    },
  })

  await prisma.socialActivity.create({
    data: {
      userId: mochi.id,
      type: 'task_completed',
      message: 'Mochi completed "Make flash cards" 🌸',
    },
  })

  // Encouragements
  await prisma.encouragement.create({
    data: {
      senderId: luna.id,
      receiverId: demo.id,
      emoji: '🌸',
      message: 'You got this, Alex!',
    },
  })

  await prisma.encouragement.create({
    data: {
      senderId: mochi.id,
      receiverId: demo.id,
      emoji: '💛',
    },
  })

  console.log('✅ Seed complete!')
  console.log('')
  console.log('Demo accounts:')
  console.log('  demo@puffpal.app / password123')
  console.log('  luna@puffpal.app / password123')
  console.log('  mochi@puffpal.app / password123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
