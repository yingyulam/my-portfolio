import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ogImage } from '@/lib/metadata'
import { siteDescription, siteUrl } from '@/lib/site'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['SOFT', 'opsz'],
})
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  // Lets Next.js turn relative paths (like the preview image) into full addresses
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Yingyu Lin',
    template: '%s — Yingyu Lin',
  },
  description: siteDescription,
  // Link previews on LinkedIn, Slack, etc. for the Home page.
  // Other pages set their own with pageMetadata() in lib/metadata.ts.
  openGraph: {
    type: 'website',
    siteName: 'Yingyu Lin',
    locale: 'en_CA',
    url: '/',
    title: 'Yingyu Lin',
    description: siteDescription,
    images: [ogImage],
  },
  twitter: { card: 'summary_large_image', images: [ogImage.url] },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only rounded-full bg-plum px-4 py-2 text-sm text-canvas focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        {/* Counts visits for the Vercel dashboard. Shows nothing on the page. */}
        <Analytics />
      </body>
    </html>
  )
}
