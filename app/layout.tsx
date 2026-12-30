import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompted — Teach a machine something new',
  description: 'Build a tiny AI that does one thing really well. A Hack Club YSWS for curious builders.',
  openGraph: {
    title: 'Prompted — Teach a machine something new',
    description: 'Build a tiny AI that does one thing really well.',
    type: 'website'
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
