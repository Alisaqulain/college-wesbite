import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Toast from '@/components/Toast'
import { SessionProvider } from '@/components/SessionProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Edagen - Admission Hub | Find Your Perfect College',
  description: 'Your trusted partner in finding the perfect college and shaping your career. Browse colleges, courses, compare options, and get expert guidance.',
  keywords: 'college admission, courses, education, career guidance, college search',
  openGraph: {
    title: 'Edagen - Admission Hub',
    description: 'Your trusted partner in finding the perfect college and shaping your career.',
    images: ['/logo.png'],
    type: 'website',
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
        <SessionProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <Toast />
        </SessionProvider>
      </body>
    </html>
  )
}

