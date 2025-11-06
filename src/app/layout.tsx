import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { LanguageProvider } from '@/lib/i18n/LanguageContext'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'PaperFlow - AI Document Translation',
  description: 'Automated AI-powered document translation service. Upload your documents and get professional translations in seconds.',
  keywords: 'AI translation, document translation, automated translation, PDF translation, OCR, multilingual',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navigation />
            {children}
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}