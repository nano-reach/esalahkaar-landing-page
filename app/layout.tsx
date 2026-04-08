import type { Metadata } from 'next';
import { Poppins, JetBrains_Mono } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import '../styles/globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://esalahkaar.com'),
  title: {
    default: 'eSalahKaar — Expert MBA Guidance, On Demand',
    template: '%s — eSalahKaar',
  },
  description:
    'Connect with verified students from IIMs, XLRI, ISB & top B-schools for 1:1 MBA guidance sessions via voice call or chat. Pay per minute. No subscriptions.',
  keywords: [
    'MBA guidance',
    'CAT preparation',
    'IIM admission',
    'MBA mentor',
    'B-school consultation',
    'CAT mentor',
    'XAT preparation',
    'GMAT preparation',
    'MBA interview prep',
    'GD PI preparation',
    'WAT preparation',
    'IIM Ahmedabad',
    'IIM Bangalore',
    'XLRI',
    'ISB',
    'FMS',
    'MBA aspirant',
    'MBA counselling',
    'MBA consultation app',
    'eSalahKaar',
    'e-SalahKaar',
  ],
  authors: [{ name: 'Labhakarini InfoTech (P) LTD' }],
  openGraph: {
    title: 'eSalahKaar — Expert MBA Guidance, On Demand',
    description: '1:1 voice calls and chat with verified B-school students. From ₹20/min.',
    url: 'https://esalahkaar.com',
    siteName: 'eSalahKaar',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'eSalahKaar — Expert MBA Guidance, On Demand',
    description: '1:1 voice calls and chat with verified B-school students. From ₹20/min.',
    images: ['/images/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${jetbrainsMono.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
