import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { DestinationExplorer } from '@/components/DestinationExplorer';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Domestic Tours',
  description:
    'Explore Shimla, Manali, Amritsar, Jaipur, Udaipur, Jaisalmer, Kashmir, and Goa with chauffeur-driven vehicles and custom holidays by Malkeet Tour & Travel.',
  alternates: {
    canonical: '/domestic-tours',
  },
};

export default function DomesticToursPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              Explore India
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              Domestic Tours &amp;{' '}
              <span className="italic font-normal text-[#D6B77A]">Outstation Routes</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              From Shimla, Manali, and Amritsar to royal Rajasthan circuits and coastal escapes—travel comfortably in a private Innova Crysta, sedan, or Tempo Traveller.
            </p>
            <div className="pt-2">
              <Link
                href="/international-tours"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
              >
                <span>Also explore International Tours</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationExplorer
            initialScope="Domestic"
            showFilter={false}
            heading="Suggested Domestic Destinations"
            subheading="Select any region below to view suggested highlights or request a custom road or holiday quote."
          />
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 py-16 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Custom Domestic Itinerary
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
              Plan Your Domestic Journey
            </h2>
          </div>
          <EnquiryForm initialDestination="Domestic Tour — India" />
        </div>
      </section>
    </PageShell>
  );
}
