import type { Metadata } from 'next';
import { PageShell } from '@/components/PageShell';
import { ChauffeurServicesShowcase } from '@/components/ChauffeurServicesShowcase';
import { FleetShowcase } from '@/components/FleetShowcase';
import { ServicesGrid } from '@/components/ServicesGrid';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Travel Services',
  description:
    'Delhi local taxi, outstation taxi, Innova Crysta booking, Tempo Traveller, airport transfers, and family & group travel by Malkeet Tour & Travel.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              Chauffeur &amp; Travel Desk
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              TRAVEL SERVICES,{' '}
              <span className="italic font-normal text-[#D6B77A]">REDEFINED</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Local Delhi taxis, airport pickups, Innova Crysta outstation hires, Tempo Travellers, and customized group travel coordinated directly from our dispatch desk.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ChauffeurServicesShowcase />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FleetShowcase />
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Service Details
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
              How We Assist Your Journey
            </h2>
          </div>
          <ServicesGrid showDetails />
        </div>
      </section>

      <section id="enquiry" className="scroll-mt-24 py-16 lg:py-24 bg-[#F5F5F2] border-t border-[#E5E3DC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Book A Ride
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111]">
              Request Vehicle or Tour Availability
            </h2>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </PageShell>
  );
}
