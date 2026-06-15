import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#050505',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://vantair.io'),
  title: {
    default: 'VANTAIR — The Intelligence Beneath Digital Value',
    template: '%s | VANTAIR',
  },
  description:
    'VANTAIR is an AI-native intelligence layer that reads, interprets, and translates on-chain activity into clear insight. Read the signal before the world reacts.',
  keywords: [
    'AI',
    'crypto',
    'on-chain',
    'intelligence',
    'Web3',
    'analytics',
    'risk',
    'wallet',
    'blockchain',
    'DeFi',
    'DAO',
    'governance',
    'wallet intelligence',
    'on-chain analytics',
    'AI crypto tool',
    'risk scoring',
    'digital assets',
  ],
  authors: [{ name: 'VANTAIR' }],
  creator: 'VANTAIR',
  publisher: 'VANTAIR',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vantair.io',
    siteName: 'VANTAIR',
    title: 'VANTAIR — The Intelligence Beneath Digital Value',
    description:
      'AI-native intelligence layer that reads, interprets, and translates on-chain activity into clear insight. Read the signal before the world reacts.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'VANTAIR — The Intelligence Beneath Digital Value',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VANTAIR — The Intelligence Beneath Digital Value',
    description:
      'AI-native intelligence layer that reads, interprets, and translates on-chain activity into clear insight.',
    images: ['/og-image.png'],
    creator: '@vantair',
  },
  alternates: {
    canonical: 'https://vantair.io',
  },
  category: 'technology',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="application-name" content="VANTAIR" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="VANTAIR" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#050505" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
      </head>
      <body>{children}</body>
    </html>
  );
}
