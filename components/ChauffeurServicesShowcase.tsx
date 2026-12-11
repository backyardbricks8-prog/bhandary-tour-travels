'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CHAUFFEUR_SERVICES } from '@/lib/data';

export function ChauffeurServicesShowcase() {
  const router = useRouter();

  const handleBookService = (serviceTitle: string) => {
    const panel = document.getElementById('booking-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-prefill-booking', { detail: { service: serviceTitle } })
      );
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: serviceTitle })
      );
      return;
    }

    const enquiry = document.getElementById('enquiry');
    if (enquiry) {
      enquiry.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: serviceTitle })
      );
    } else {
      router.push(`/contact?destination=${encodeURIComponent(serviceTitle)}#enquiry`);
    }
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2.5">
            Mobility &amp; Hospitality
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#111111] tracking-tight leading-tight text-balance">
            TRAVEL SERVICES,{' '}
            <span className="italic font-normal text-[#101820]">REDEFINED</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-[#4B5563] max-w-md leading-relaxed">
          From executive Delhi NCR transfers to multi-day Himalayan road tours, every ride is coordinated with quiet professionalism.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CHAUFFEUR_SERVICES.map((service, idx) => (
          <motion.article
            key={service.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-white border border-[#E5E3DC] rounded-md overflow-hidden flex flex-col justify-between hover:border-[#D6B77A] transition-colors duration-200"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#101820]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                  <span className="uppercase tracking-[0.16em] text-[#D6B77A] font-medium">
                    {service.kicker}
                  </span>
                  <span className="font-serif tabular-nums text-white/75">{service.number}</span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#111111] tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#F5F5F2] flex items-center justify-between">
              <span className="text-xs text-[#4B5563]">Chauffeur-driven</span>
              <button
                type="button"
                onClick={() => handleBookService(service.title)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101820] hover:text-[#BC9958] transition-colors cursor-pointer py-1"
              >
                <span>Book Service</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
