import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Appu H P | AI/ML Engineer',
  description:
    'Portfolio of Appu H P — AI/ML Engineer, Python Developer, and CS graduate from Malnad College of Engineering.',
  keywords: ['Appu H P', 'AI Engineer', 'ML Engineer', 'Python Developer', 'Portfolio'],
  authors: [{ name: 'Appu H P' }],
  openGraph: {
    title: 'Appu H P | AI/ML Engineer',
    description: 'Portfolio of Appu H P — AI/ML Engineer and Python Developer',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-term-bg text-term-text antialiased">{children}</body>
    </html>
  )
}
