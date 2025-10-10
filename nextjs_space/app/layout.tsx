
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Innorve - Stop Renting Intelligence. Own It.',
  description: 'AI consulting firm delivering guaranteed ROI, complete ownership, and rapid value for financial services. Build-Here, Run-There model with 10X ROI guaranteed.',
  keywords: 'AI consulting, financial services, guaranteed ROI, machine learning, artificial intelligence',
  authors: [{ name: 'Innorve' }],
  creator: 'Innorve',
  publisher: 'Innorve',
  robots: 'index, follow',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  openGraph: {
    title: 'Innorve - Stop Renting Intelligence. Own It.',
    description: 'AI consulting firm delivering guaranteed ROI, complete ownership, and rapid value for financial services.',
    url: 'https://innorve.com',
    siteName: 'Innorve',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innorve - Stop Renting Intelligence. Own It.',
    description: 'AI consulting firm delivering guaranteed ROI, complete ownership, and rapid value for financial services.',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
