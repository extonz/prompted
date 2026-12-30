import type { Metadata } from 'next'
import '@hackclub/theme/css'
import './globals.css'
import { HackClubElements } from './elements'

export const metadata: Metadata = {
  title: 'Prompted — Build an AI that does one thing well',
  description: 'Learn how AI models work by building and training one of your own. A Hack Club YSWS.',
  openGraph: {
    title: 'Prompted — Build an AI that does one thing well',
    description: 'Learn how AI models work by building and training one of your own.',
    type: 'website'
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <HackClubElements />
        {children}
      </body>
    </html>
  )
}
