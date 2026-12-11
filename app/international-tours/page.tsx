import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { DestinationExplorer } from '@/components/DestinationExplorer';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'International Tours',
  description:
    'Explore suggested international destinations including Dubai and Thailand with personalized flight, airport transfer, and hotel planning by Malkeet Tour & Travel.',
  alternates: {
    canonical: '/international-tours',
  },
};

export default function InternationalToursPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              Beyond Borders
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              International Tours &amp;{' '}
              <span className="italic font-normal text-[#D6B77A]">Escapes</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Suggested international itineraries pairing Delhi airport transfers with coordinated overseas flights, stays, and local sightseeing.
            </p>
            <div className="pt-2">
              <Link
                href="/domestic-tours"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
              >
                <span>Explore Domestic Tours in India</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationExplorer
            initialScope="International"
            showFilter={false}
            heading="Suggested International Destinations"
            subheading="Browse international destination ideas below, or share your desired country in the enquiry form for custom flight and hotel planning."
          />
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 py-16 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              International Travel Desk
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
              Plan Your International Journey
            </h2>
          </div>
          <EnquiryForm initialDestination="International Holiday" />
        </div>
      </section>
    </PageShell>
  );
}
