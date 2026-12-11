import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';
import { BUSINESS_INFO, getSiteUrl } from '@/lib/config';
import { MotionProvider } from '@/components/MotionProvider';
import { MapsQuotaBanner } from '@/components/MapsQuotaBanner';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Malkeet Tour & Travel — Luxury Chauffeur, Outstation Taxi & Holiday Tours',
    template: '%s | Malkeet Tour & Travel',
  },
  description:
    'Travel in comfort and arrive in style with Malkeet Tour & Travel. Chauffeur-driven Innova Crysta, Tempo Traveller, local Delhi taxi, airport transfers, and curated outstation tours.',
  keywords: [
    'Malkeet Tour & Travel',
    'Innova Crysta Rental Delhi',
    'Chauffeur Taxi Service New Delhi',
    'Outstation Taxi Delhi',
    'Tempo Traveller Booking',
    'Airport Transfers Delhi',
    'Shimla Manali Jaipur Udaipur Tour',
  ],
  openGraph: {
    title: 'Malkeet Tour & Travel — Travel In Comfort. Arrive In Style.',
    description:
      'Premium taxi services for local journeys, outstation travel, and unforgettable holidays from New Delhi.',
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS_INFO.name,
    images: [
      {
        url: '/images/hero_innova_crysta_studio_1796998228359.jpg',
        width: 1600,
        height: 900,
        alt: 'Silver Toyota Innova Crysta in luxury studio lighting — Malkeet Tour & Travel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malkeet Tour & Travel — Travel In Comfort. Arrive In Style.',
    description:
      'Premium chauffeur-driven Innova Crysta, Tempo Traveller, airport transfers, and outstation holidays.',
    images: ['/images/hero_innova_crysta_studio_1796998228359.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    name: BUSINESS_INFO.name,
    description:
      'Premium chauffeur taxi services for Delhi local journeys, outstation travel, airport transfers, and curated domestic and international holidays.',
    url: siteUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'MINI MARKET, B1 Market, Pocket B1, Super Bazar, Janakpuri',
      addressLocality: 'New Delhi',
      addressRegion: 'Delhi',
      postalCode: '110058',
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: BUSINESS_INFO.rating,
      reviewCount: BUSINESS_INFO.reviewCount,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        closes: '23:00',
      },
    ],
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F5F5F2] text-[#111111] antialiased selection:bg-[#D6B77A] selection:text-[#111111]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MapsQuotaBanner />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
