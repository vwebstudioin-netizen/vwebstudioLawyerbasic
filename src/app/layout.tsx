import type { Metadata } from 'next'
import { Toaster } from 'sonner'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sharma & Associates | Trusted Legal Counsel Since 1998',
  description: 'Premier law firm in Hyderabad offering expert legal services in criminal defence, property disputes, family law, corporate law, and civil litigation.',
  keywords: ['lawyer', 'advocate', 'law firm', 'Hyderabad', 'criminal defence', 'property lawyer', 'family lawyer'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  )
}
