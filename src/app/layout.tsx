import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata: Metadata = {
  title: {
    default: 'Haven | Furnished Stays for Professionals',
    template: '%s | Haven',
  },
  description:
    'Fully furnished, professionally managed stays for 2 weeks to 6 months. Lower fees, no surprises, no hassle. Perfect for remote workers, relocations, and extended travel.',
  keywords: [
    'furnished apartments',
    'monthly rentals',
    'corporate housing',
    'extended stay',
    'remote work',
    'relocation',
  ],
  authors: [{ name: 'Haven' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Haven',
    title: 'Haven | Furnished Stays for Professionals',
    description:
      'Fully furnished, professionally managed stays for 2 weeks to 6 months. Lower fees, no surprises.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Haven | Furnished Stays for Professionals',
    description:
      'Fully furnished, professionally managed stays for 2 weeks to 6 months.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1a4d3e',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
