import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AI Text Summarizer',
  description: 'Summarize any text using AI-powered summarization',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}