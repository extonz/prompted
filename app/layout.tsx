import type { Metadata } from 'next'
import '@hackclub/theme/css'
import './globals.css'
import { HackClubElements } from './elements'

export const metadata: Metadata = {
  title: 'Prompted — Teach a machine something new',
  description:
    'A Hack Club YSWS for curious builders. Train tiny, specialized AI models, learn by experimenting, and earn tokens for approved hours.',
  metadataBase: new URL('https://prompted.hackclub.com'),
  openGraph: {
    title: 'Prompted — Teach a machine something new',
    description:
      'Start small. Keep teaching. Build an AI model that is yours.',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prompted — Teach a machine something new',
    description: 'A Hack Club YSWS for curious AI builders.'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <HackClubElements />
        {children}
      </body>
    </html>
  )
}