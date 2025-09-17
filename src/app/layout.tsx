import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'FormBuilder',
  description: 'The easiest way to create and manage online forms for your business.',
  keywords: ['form builder', 'saas', 'online forms', 'data collection', 'workflow automation'],
  openGraph: {
    title: 'FormBuilder',
    description: 'The easiest way to create and manage online forms for your business.',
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
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}