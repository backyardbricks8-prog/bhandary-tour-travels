import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { BUSINESS_INFO } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `Privacy Policy for ${BUSINESS_INFO.name} regarding customer taxi bookings, travel enquiries, and personal information.`,
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-14 lg:py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6B77A] mb-2">
            Legal Information
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-14 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-md border border-[#E5E3DC] p-8 sm:p-10 space-y-6 text-sm sm:text-base text-[#4B5563] leading-relaxed">
          <p>
            {BUSINESS_INFO.name} respects your privacy and handles booking and travel enquiry details responsibly.
          </p>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a booking request, travel enquiry, or feedback form on our website, we collect the contact and trip details you voluntarily provide—such as your full name, phone number, pickup or destination details, travel date, number of travellers, and vehicle preferences.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              2. How We Use Your Details
            </h2>
            <p>
              Your details are used solely to respond to your ride or tour enquiry, coordinate requested chauffeur or holiday arrangements, and confirm availability. We do not sell or rent customer contact details to third-party marketers.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              3. Third-Party Services &amp; Maps
            </h2>
            <p>
              Our website integrates interactive Google Maps features to help you locate our New Delhi office. Use of Google Maps features is also subject to the{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#101820] hover:text-[#BC9958]"
              >
                Google Privacy Policy
              </a>
              .
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-serif text-xl font-semibold text-[#111111]">
              4. Contact Our Office
            </h2>
            <p>
              If you would like to update or remove enquiry records you submitted, please visit or contact our office at {BUSINESS_INFO.address}.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
