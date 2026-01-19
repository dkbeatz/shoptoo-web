import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { Providers } from '@/store/Providers'
import ToastProvider from '@/components/common/ToastProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shoptoo! - Online Shopping for Electronics, Fashion, Home & More',
  description: 'Shoptoo! - India\'s leading online shopping destination for electronics, fashion, home appliances, and more. Best prices, fast delivery, and easy returns.',
  keywords: 'online shopping, electronics, fashion, home appliances, shoptoo, ecommerce',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <ToastProvider />
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}