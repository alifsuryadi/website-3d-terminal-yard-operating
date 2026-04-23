import type { Metadata } from 'next'
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Terminal Yard Operating',
  description: 'Autonomous, agentic AI-driven terminal yard logistics workflows',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
