import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import MainLayoutClient from './MainLayoutClient'

export default async function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    redirect('/login')
  }

  const avatar = await prisma.avatar.findUnique({
    where: { userId: session.user.id },
  })

  const avatarData = avatar
    ? {
        id: avatar.id,
        name: avatar.name,
        animalType: avatar.animalType as any,
        bodyColor: avatar.bodyColor,
        earVariant: avatar.earVariant as any,
        expression: avatar.expression as any,
        accessory: (avatar.accessory as any) || null,
      }
    : undefined

  return <MainLayoutClient avatarData={avatarData}>{children}</MainLayoutClient>
}
