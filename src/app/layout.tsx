import type { Metadata } from 'next';
import { Playfair_Display, Montserrat } from 'next/font/google';
import { cn } from '@/lib/utils';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollProgress } from '@/components/layout/ScrollProgress';
import { NoiseTexture } from '@/components/ui/NoiseTexture';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vertexpartners.com'),
  title: {
    default: 'Vertex Partners — Strategic Insights. Measurable Impact.',
    template: '%s | Vertex Partners',
  },
  description:
    'Singapore-based executive search and HR consulting firm. We connect exceptional talent with leading organizations through strategic recruitment, leadership consulting, and workforce solutions.',
  keywords: [
    'executive search',
    'HR consulting',
    'leadership consulting',
    'talent strategy',
    'Singapore',
    'workforce solutions',
    'Vertex Partners',
  ],
  authors: [{ name: 'Vertex Partners' }],
  creator: 'Vertex Partners',
  openGraph: {
    type: 'website',
    locale: 'en_SG',
    url: 'https://vertexpartners.com',
    siteName: 'Vertex Partners',
    title: 'Vertex Partners — Strategic Insights. Measurable Impact.',
    description:
      'Executive search and HR consulting that delivers measurable impact. Singapore-based, globally connected.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vertex Partners',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vertex Partners — Strategic Insights. Measurable Impact.',
    description:
      'Executive search and HR consulting that delivers measurable impact.',
    images: ['/og-image.png'],
  },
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
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(playfair.variable, montserrat.variable)}
    >
      <body className="noise-texture">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2 focus:bg-navy-900 focus:text-white focus:rounded"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <NoiseTexture />
      </body>
    </html>
  );
}
