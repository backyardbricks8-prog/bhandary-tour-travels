import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { ContactSection } from '@/components/ContactSection';
import { getServerMapsApiKey } from '@/lib/maps';
import { BUSINESS_INFO } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Book a ride or visit ${BUSINESS_INFO.name} at ${BUSINESS_INFO.address} (Closing time: ${BUSINESS_INFO.closingTime}).`,
  alternates: {
    canonical: '/contact',
  },
};

interface ContactPageProps {
  searchParams: Promise<{ destination?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialDestination = typeof params.destination === 'string' ? params.destination : '';
  const mapsApiKey = getServerMapsApiKey();

  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              {BUSINESS_INFO.brandUpper} · {BUSINESS_INFO.shortLocation}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              Contact &amp;{' '}
              <span className="italic font-normal text-[#D6B77A]">Booking Desk</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Visit our Janakpuri office before {BUSINESS_INFO.closingTime}, reach us via WhatsApp, or submit your itinerary details below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection mapsApiKey={mapsApiKey} initialDestination={initialDestination} />
        </div>
      </section>
    </PageShell>
  );
}
