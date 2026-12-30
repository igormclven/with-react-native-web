import type { Metadata, Viewport } from 'next'

import { SiteShell } from '@/components/site/site-shell'
import { StyleRegistry } from '@/components/style-registry'
import { ThemeProvider, ThemeScript } from '@/components/theme'

import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'),
  title: {
    default: 'React Native for Web on Next.js',
    template: '%s | React Native for Web',
  },
  description:
    'Reference example of react-native-web 0.22 with Next.js 16 App Router, React 19, server-side StyleSheet extraction, streaming SSR and a token-driven theme.',
  openGraph: {
    type: 'website',
    siteName: 'React Native for Web',
    title: 'React Native for Web on Next.js',
    description:
      'Reference example of react-native-web 0.22 with Next.js 16 App Router, React 19, server-side StyleSheet extraction, streaming SSR and a token-driven theme.',
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light dark',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <StyleRegistry>
            <SiteShell>{children}</SiteShell>
          </StyleRegistry>
        </ThemeProvider>
      </body>
    </html>
  )
}
