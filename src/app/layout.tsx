import type { Metadata } from 'next'
import './globals.css'
import { Providers } from './providers'

export const metadata: Metadata = {
  title: 'PuffPal — Your tiny companion for gentle progress',
  description:
    'PuffPal is a cute productivity companion platform that helps you make gentle progress on your tasks with the support of your personalized companion.',
  openGraph: {
    title: 'PuffPal — Your tiny companion for gentle progress',
    description:
      'Meet your tiny companion for gentle progress. Cute avatars, gentle task tracking, and friendly accountability.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
