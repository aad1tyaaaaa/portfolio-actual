import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import ClickVoice from '@/components/ClickVoice'

export const metadata: Metadata = {
  title: 'Aaditya Jaiswar -- Software Engineer',
  description: 'Aaditya Jaiswar is a software engineer building full-stack, AI and LLM-powered products.',
  openGraph: {
    title: 'Aaditya Jaiswar -- Software Engineer',
    description: 'Aaditya Jaiswar is a software engineer building full-stack, AI and LLM-powered products.',
    images: '/home.png',
  },
  twitter: { card: 'summary_large_image', images: '/home.png' },
  icons: {
    icon: '/face.png',
    apple: '/face.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ClickVoice />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
