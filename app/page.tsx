import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { PageShell } from '@/components/PageShell';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};
import { HeroSection } from '@/components/HeroSection';
import { FloatingBookingPanel } from '@/components/FloatingBookingPanel';
import { ChauffeurServicesShowcase } from '@/components/ChauffeurServicesShowcase';
import { FleetShowcase } from '@/components/FleetShowcase';
import { DestinationExplorer } from '@/components/DestinationExplorer';
import { PackagesSection } from '@/components/PackagesSection';
import { EditorialGallery } from '@/components/EditorialGallery';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { ContactSection } from '@/components/ContactSection';
import { TRUST_HIGHLIGHTS } from '@/lib/data';
import { BUSINESS_INFO } from '@/lib/config';
import { getServerMapsApiKey } from '@/lib/maps';

export default function HomePage() {
  const mapsApiKey = getServerMapsApiKey();

  return (
    <PageShell>
      {/* 1. Studio Innova Crysta Hero */}
      <HeroSection />

      {/* 2. Floating Dark Glass Booking Panel */}
      <FloatingBookingPanel />

      {/* 3. Trust Strip */}
      <section className="py-16 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Why Travel With Malkeet Tour &amp; Travel</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div
                key={item.number}
                className="pt-5 border-t border-[#E5E3DC] space-y-2.5"
              >
                <span className="font-serif text-sm font-semibold text-[#BC9958] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#111111]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Travel Services, Redefined */}
      <section id="services" className="scroll-mt-24 py-20 lg:py-24 bg-white border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ChauffeurServicesShowcase />
        </div>
      </section>

      {/* 5. Fleet Showcase: The Right Ride For Every Journey */}
      <section id="fleet" className="scroll-mt-24 py-20 lg:py-28 bg-[#111111] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FleetShowcase />
        </div>
      </section>

      {/* 6. Discover Your Next Destination */}
      <section id="destinations" className="scroll-mt-24 py-20 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <DestinationExplorer />
          <div className="mt-10 pt-8 border-t border-[#E5E3DC] flex flex-wrap items-center justify-between gap-4 text-sm">
            <span className="text-[#4B5563]">
              Explore curated domestic and international tour circuits
            </span>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/domestic-tours"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101820] hover:text-[#BC9958] transition-colors"
              >
                <span>Domestic Tours</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/international-tours"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101820] hover:text-[#BC9958] transition-colors"
              >
                <span>International Tours</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Editorial Split-Screen About: More Than Just A Ride */}
      <section className="py-20 lg:py-24 bg-white border-y border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] rounded-md overflow-hidden border border-[#E5E3DC] bg-[#101820]">
              <Image
                src="/images/fleet_executive_sedan_1796998227882.jpg"
                alt="Executive chauffeur sedan awaiting guests beneath a hotel portico at twilight"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958]">
                  About {BUSINESS_INFO.name}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#111111] tracking-tight leading-tight text-balance">
                  MORE THAN JUST A{' '}
                  <span className="italic font-normal text-[#101820]">RIDE</span>
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
                From early-morning Delhi airport pickups to week-long Himalayan family holidays, {BUSINESS_INFO.name} treats every kilometre with calm reliability.
              </p>

              <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                Based in Janakpuri, New Delhi, we pair clean, well-kept vehicles—including the Toyota Innova Crysta and executive Tempo Travellers—with thoughtful itinerary coordination so every journey feels effortless.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#101820] text-[#D6B77A] text-xs font-semibold uppercase tracking-wider hover:bg-[#111111] transition-colors"
                >
                  <span>Our Story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[#E5E3DC] text-[#111111] text-xs font-semibold uppercase tracking-wider hover:border-[#D6B77A] transition-colors"
                >
                  <span>View Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Holiday Packages */}
      <section id="packages" className="scroll-mt-24 py-20 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PackagesSection />
        </div>
      </section>

      {/* 9. Visual Journal Gallery */}
      <section className="py-20 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2.5">
              On The Road
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight text-balance">
              Moments Across India &amp; Beyond
            </h2>
          </div>
          <EditorialGallery />
        </div>
      </section>

      {/* 10. Verified Reviews & Feedback */}
      <section className="py-20 lg:py-24 bg-[#FAF9F6] border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialsSection />
        </div>
      </section>

      {/* 11. Bold Dark Booking CTA Banner */}
      <section className="py-20 lg:py-24 bg-[#101820] text-white border-y border-[#D6B77A]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#D6B77A]">
            {BUSINESS_INFO.brandUpper}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-balance">
            YOUR NEXT JOURNEY{' '}
            <span className="italic font-normal text-[#D6B77A]">STARTS HERE.</span>
          </h2>
          <p className="text-base sm:text-lg text-white/80 max-w-2xl mx-auto leading-relaxed">
            Let Malkeet Tour &amp; Travel take you there with comfortable and convenient travel services.
          </p>
          <div className="pt-2">
            <Link
              href="#enquiry"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-sm bg-[#D6B77A] hover:bg-[#E3C88E] text-[#111111] text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors"
            >
              <span>PLAN YOUR JOURNEY</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Contact, Google Map & Full Enquiry Desk */}
      <section className="py-20 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection mapsApiKey={mapsApiKey} />
        </div>
      </section>
    </PageShell>
  );
}
