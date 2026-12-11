import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { PackagesSection } from '@/components/PackagesSection';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Tour Packages',
  description:
    'Browse holiday categories—Domestic Holidays, International Holidays, Family Trips, Honeymoon Trips, and Weekend Getaways—with custom chauffeur vehicles and price on request.',
  alternates: {
    canonical: '/packages',
  },
};

interface PackagesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function PackagesPage({ searchParams }: PackagesPageProps) {
  const params = await searchParams;
  const initialCategory = typeof params.category === 'string' ? params.category : 'All';

  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              Holiday Categories
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              Tour Packages &amp;{' '}
              <span className="italic font-normal text-[#D6B77A]">Custom Holidays</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Every holiday is tailored to your travel dates, preferred chauffeur vehicle, stay tier, and group size.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PackagesSection initialCategory={initialCategory} />
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 py-16 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Request Pricing
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
              Plan Your Perfect Holiday
            </h2>
          </div>
          <EnquiryForm initialDestination={initialCategory !== 'All' ? initialCategory : ''} />
        </div>
      </section>
    </PageShell>
  );
}
