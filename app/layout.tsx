/* eslint-disable @next/next/next-script-for-ga */
import { JsonLd } from '@/components/JsonLd';
import {
  getSiteJsonLd,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import { Space_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from './Providers';

const space_mono = Space_Mono({ weight: ['400', '700'], subsets: ['latin'] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'dark',
  themeColor: '#131316',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Jeferson Mesquita | Engenheiro de Software Full Stack',
    template: '%s | Jeferson Mesquita',
  },
  description: SITE_DESCRIPTION,
  applicationName: `Portfólio de ${SITE_NAME}`,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Tecnologia',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Jeferson Mesquita | Engenheiro de Software Full Stack',
    description: SITE_DESCRIPTION,
    url: '/',
    siteName: `Portfólio de ${SITE_NAME}`,
    type: 'website',
    locale: 'pt_BR',
    countryName: 'Brasil',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1400,
        height: 642,
        type: 'image/png',
        alt: 'Jeferson Mesquita, engenheiro de software full stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jeferson Mesquita | Engenheiro de Software Full Stack',
    description: SITE_DESCRIPTION,
    creator: '@_jeferson___',
    images: [
      {
        url: '/twitter-image.png',
        width: 1400,
        height: 642,
        alt: 'Jeferson Mesquita, engenheiro de software full stack',
      },
    ],
  },
  verification: {
    google: 'CrYWSwBqLw0c04-gJS14BiHsvS-lXboPzcWsQkQngbw',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <JsonLd data={getSiteJsonLd()} />
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2CBCW9ZF03"
        />
      </head>
      <body
        className={`${space_mono.className} max-w-screen h-screen w-screen overflow-x-hidden`}
      >
        <Providers>{children}</Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
