// Root layout: site-wide metadata, the xT brand head tags and the Fumadocs provider.
import { RootProvider } from 'fumadocs-ui/provider/next'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import './global.css'

// Mirrors the brand kit's pack/web/head.html; the files it names sit in public/.
export const metadata: Metadata = {
  metadataBase: new URL('https://docs.xthrasherrr.dev'),
  title: {
    default: 'xT Docs',
    template: '%s · xT Docs'
  },
  description:
    'Documentation for xT Development resources. Everything you need for the free and paid FiveM resources, plus a collection of RedM development links.',
  applicationName: 'xT Docs',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' }
    ],
    apple: '/apple-touch-icon.png'
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'xT Development',
    images: [{ url: '/og-default-1200x630.png', width: 1200, height: 630 }]
  },
  twitter: { card: 'summary_large_image' }
}

// The notebook layout's Title Case labels, in the brand's sentence case. Keys are
// Fumadocs' text plus its translation note in brackets.
const translations = {
  'Previous Page(pagination)': 'Previous page',
  'Next Page(pagination)': 'Next page',
  'No Headings(table of contents)': 'No headings'
}

export const viewport: Viewport = {
  themeColor: '#110D0C'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* The brand has no light theme, so dark is forced and the toggle is hidden. */}
        <RootProvider
          theme={{ forcedTheme: 'dark', defaultTheme: 'dark', hotKey: false }}
          i18n={{ translations }}
        >
          {children}
        </RootProvider>
      </body>
    </html>
  )
}
