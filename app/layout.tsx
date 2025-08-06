import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import { CartProvider } from '@/providers/cart-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Shega Pizza & Coffee - Authentic Food & Premium Coffee',
  description: 'Experience the perfect blend of authentic flavors, premium coffee, and warm hospitality at Shega Pizza & Coffee. Serving breakfast and lunch with quality ingredients.',
  keywords: 'pizza, coffee, restaurant, breakfast, lunch, authentic food, premium coffee',
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <Navigation />
          {children}
          <Footer />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  )
}
