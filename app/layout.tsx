import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import Header from '../components/Header'
import Footer from '../components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DataMod Ventures - Investing in India\'s AI Revolution',
  description: 'DataMod Ventures backs ambitious AI founders based in India who want to go-to-market in the US. Unlocking explosive growth by investing in India\'s boldest AI startups.',
  keywords: ['venture capital', 'AI', 'India', 'startups', 'artificial intelligence', 'investment'],
  openGraph: {
    title: 'DataMod Ventures - Investing in India\'s AI Revolution',
    description: 'Backing ambitious AI founders based in India who want to go-to-market in the US.',
    url: 'https://datamodventures.com',
    siteName: 'DataMod Ventures',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataMod Ventures - Investing in India\'s AI Revolution',
    description: 'Backing ambitious AI founders based in India who want to go-to-market in the US.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}