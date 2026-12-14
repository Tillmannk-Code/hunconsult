import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Newsreader } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'latin-ext'], variable: '--font-inter' })
const newsreader = Newsreader({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-newsreader',
  style: ['normal', 'italic'],
})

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
  themeColor: '#0e1a24',
  colorScheme: 'light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={`${inter.variable} ${newsreader.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
