import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'GenAIthon 2026 – India\'s Generative AI Hackathon',
  description: 'GenAIthon 2026 is India\'s premier student-led Generative AI innovation hackathon, organized by ACM Student Chapters. Build AI solutions, collaborate with industry, and showcase your talent.',
  keywords: ['AI Hackathon', 'Generative AI', 'ACM', 'Student Innovation', 'GenAIthon 2026', 'India Tech', 'Machine Learning Competition'],
  openGraph: {
    title: 'GenAIthon 2026 – India\'s Emerging Generative AI Innovation Hackathon',
    description: 'Build AI Solutions. Collaborate with Industry. Showcase Your Talent. Register for GenAIthon 2026.',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GenAIthon 2026',
    description: 'India\'s premier student-led Generative AI hackathon.',
  },
  generator: 'Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen bg-background antialiased">
        {children}
      </body>
    </html>
  )
}
