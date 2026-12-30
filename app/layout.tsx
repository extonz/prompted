import type { Metadata } from 'next'
import { themeScript } from '@hackclub/theme'
import '@hackclub/theme/css'
import './globals.css'
import { HackClubElements } from './elements'

export const metadata: Metadata = {
  title: 'Prompted — Build your own AI model',
  description: 'Learn how AI models work by building and training one of your own. A Hack Club YSWS.',
  openGraph: {
    title: 'Prompted — Build your own AI model',
    description: 'Learn how AI models work by building and training one of your own.',
    type: 'website'
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <HackClubElements />
        {children}
      </body>
    </html>
  )
}
