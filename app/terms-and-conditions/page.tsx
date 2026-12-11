import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { BUSINESS_INFO } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: `Terms and Conditions for chauffeur bookings and holiday planning with ${BUSINESS_INFO.name}.`,
  alternates: {
    canonical: '/terms-and-conditions',
  },
};

export default function TermsPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6B77A] mb-2">
            Legal Information
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
            Terms and Conditions
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-md border border-[#E5E3DC] p-8 sm:p-10 space-y-6 text-sm sm:text-base text-[#4B5563] leading-relaxed">
          <p>
            Welcome to {BUSINESS_INFO.name}. By browsing this website or submitting a ride or travel enquiry, you agree to the following general terms.
          </p>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              1. Booking Enquiries &amp; Custom Quotes
            </h2>
            <p>
              Destinations, vehicle categories, and sample holiday routes presented on this site are for planning inspiration only and do not constitute confirmed pricing or guaranteed availability. All quotes, chauffeur assignments, and hotel confirmations are provided directly upon consultation based on live availability at the time of booking.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              2. Chauffeur Travel, Airlines &amp; Hotels
            </h2>
            <p>
              Confirmed vehicle hires, flight tickets, and hotel reservations remain subject to applicable route, toll/parking, cancellation, and supplier terms communicated clearly prior to booking confirmation.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              3. Google Maps Integration
            </h2>
            <p>
              This website integrates Google Maps features to display our office location. By using the interactive map, you agree to be bound by the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#101820] hover:text-[#BC9958]"
              >
                Google Maps / Google Earth Additional Terms of Service
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              4. Office Address
            </h2>
            <p>
              {BUSINESS_INFO.name} · {BUSINESS_INFO.address} (Closing time: {BUSINESS_INFO.closingTime}).
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
