import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Clock, Star } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { TRUST_HIGHLIGHTS } from '@/lib/data';
import { BUSINESS_INFO } from '@/lib/config';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Malkeet Tour & Travel in New Delhi—your chauffeur taxi, Innova Crysta, Tempo Traveller, and holiday planning specialists.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="bg-[#111111] text-white py-16 lg:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6B77A]">
              About Us · {BUSINESS_INFO.shortLocation}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
              MORE THAN JUST A{' '}
              <span className="italic font-normal text-[#D6B77A]">RIDE</span>
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              {BUSINESS_INFO.name} pairs dependable chauffeur-driven vehicles with thoughtful domestic and international trip planning from our New Delhi office.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-[#F5F5F2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] rounded-md overflow-hidden border border-[#E5E3DC] bg-[#101820]">
              <Image
                src="/images/hero_innova_crysta_studio_1796998228359.jpg"
                alt="Silver Toyota Innova Crysta in studio lighting"
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight text-balance">
                Comfort, Punctuality &amp; Personal Hospitality
              </h2>
              <p className="text-base text-[#4B5563] leading-relaxed">
                Whether greeting guests at Indira Gandhi International Airport, navigating New Delhi for corporate meetings, or guiding families through Himachal and Rajasthan, we focus on effortless travel from door to destination.
              </p>
              <p className="text-base text-[#4B5563] leading-relaxed">
                From our Janakpuri travel desk at {BUSINESS_INFO.address}, we coordinate Toyota Innova Crysta bookings, Tempo Travellers, local taxis, and complete holiday packages with clear communication.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E3DC] text-sm">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#BC9958] font-medium text-xs uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Office</span>
                  </div>
                  <p className="text-[#111111] font-medium">Janakpuri, Delhi 110058</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#BC9958] font-medium text-xs uppercase tracking-wider">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Hours</span>
                  </div>
                  <p className="text-[#111111] font-medium">Open until {BUSINESS_INFO.closingTime}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#BC9958] font-medium text-xs uppercase tracking-wider">
                    <Star className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Rating</span>
                  </div>
                  <p className="text-[#111111] font-medium tabular-nums">
                    {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#101820] text-[#D6B77A] text-xs font-semibold uppercase tracking-wider hover:bg-[#111111] transition-colors"
                >
                  <span>Plan Your Journey</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[#E5E3DC] text-[#111111] text-xs font-semibold uppercase tracking-wider hover:border-[#D6B77A] transition-colors"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-white border-t border-[#E5E3DC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Why Ride With Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight">
              The Malkeet Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_HIGHLIGHTS.map((item) => (
              <div key={item.number} className="pt-5 border-t border-[#E5E3DC] space-y-2.5">
                <span className="font-serif text-sm font-semibold text-[#BC9958] tabular-nums">
                  {item.number}.
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#111111]">{item.title}</h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
