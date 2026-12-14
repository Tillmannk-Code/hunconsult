import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit, Public_Sans } from 'next/font/google'
import { RevealObserver } from '@/components/site/reveal-observer'
import './globals.css'

const publicSans = Public_Sans({ subsets: ['latin', 'latin-ext'], variable: '--font-public-sans' })
const outfit = Outfit({ subsets: ['latin', 'latin-ext'], variable: '--font-outfit' })

export const metadata: Metadata = {
  metadataBase: new URL('https://hunconsult.com'),
  title: 'HUNCONSULT: Kft. in Ungarn persönlich begleitet',
  description:
    'Kft. in Ungarn gründen – Ihr Gründungspaket mit persönlicher Begleitung auf Deutsch. Norbert Péter koordiniert Anwalt, Bank und Behörden – auch nach der Gründung.',
  authors: [{ name: 'Norbert Péter' }],
  openGraph: {
    title: 'HUNCONSULT: Kft. in Ungarn persönlich begleitet',
    description: 'Ihr Gründungspaket mit persönlicher Begleitung auf Deutsch.',
    images: ['/images/hero-norbert-peter.jpg'],
    locale: 'de_DE',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#121c27',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${publicSans.variable} ${outfit.variable} bg-background`}>
      <body className="antialiased">
        {children}
        <RevealObserver />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
