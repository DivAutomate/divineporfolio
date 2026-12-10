import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { site, siteUrl } from '@/lib/site'
import './globals.css'

const manrope = localFont({
  src: './fonts/manrope-variable-latin.woff2',
  weight: '200 800',
  style: 'normal',
  variable: '--font-manrope',
  display: 'swap',
})

const dmMono = localFont({
  src: [
    { path: './fonts/dm-mono-400-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/dm-mono-500-latin.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-mono',
  display: 'swap',
})

const instrumentSerif = localFont({
  src: [
    { path: './fonts/instrument-serif-regular-latin.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-serif-italic-latin.woff2', weight: '400', style: 'italic' },
  ],
  variable: '--font-instrument-serif',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Divine Jude | AI-Powered Executive Assistant',
    template: '%s | Divine Jude',
  },
  description: 'Divine Jude works as an AI-powered executive assistant for founders and small teams. Inbox, calendar, projects and research, with AI and n8n automations behind the work.',
  metadataBase: new URL(siteUrl),
  authors: [{ name: 'Divine Jude' }],
  creator: 'Divine Jude',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Divine Jude | AI-Powered Executive Assistant',
    description: 'Executive support for founders, run on AI and n8n automations.',
    url: '/',
    siteName: 'Divine Jude',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divine Jude | AI-Powered Executive Assistant',
    description: 'Executive support for founders, run on AI and n8n automations.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f4f3ef',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    url: siteUrl,
    image: `${siteUrl}${site.portrait}`,
    jobTitle: 'AI-Powered Executive Assistant',
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressCountry: 'NG' },
    sameAs: site.socials.map((social) => social.href),
    knowsAbout: [
      'Executive support',
      'AI and workflow automation',
      'Project coordination',
      'Lead generation',
      'E-commerce operations',
    ],
  }

  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmMono.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" id="top" suppressHydrationWarning>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <SpeedInsights />
      </body>
    </html>
  )
}
