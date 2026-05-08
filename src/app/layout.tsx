import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Montfort School Kadapa – CBSE Affiliated | Excellence in Education',
  description: 'Montfort School Kadapa – A CBSE affiliated co-educational school managed by Brothers of St. Gabriel Educational Society. Nurturing excellence since 2012.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
