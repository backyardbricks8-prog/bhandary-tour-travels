import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { PageShell } from '@/components/PageShell';

export default function NotFound() {
  return (
    <PageShell>
      <section className="py-24 lg:py-32 bg-[#F5F5F2]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-sm bg-[#101820] text-[#D6B77A] flex items-center justify-center mx-auto">
            <Compass className="w-7 h-7" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#BC9958]">
            Page Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#111111] tracking-tight">
            This Route Could Not Be Found
          </h1>
          <p className="text-base text-[#4B5563] leading-relaxed">
            The page you requested may have been moved or does not exist. Explore our chauffeur services, destinations, or contact our New Delhi booking desk.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back To Home</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[#E5E3DC] bg-white text-[#111111] hover:border-[#D6B77A] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <span>Contact Booking Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
