'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TRAVEL_SERVICES } from '@/lib/data';

interface ServicesGridProps {
  showDetails?: boolean;
}

export function ServicesGrid({ showDetails = false }: ServicesGridProps) {
  const router = useRouter();

  const handleSelectService = (serviceTitle: string) => {
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: serviceTitle })
      );
    } else {
      router.push(`/contact?destination=${encodeURIComponent(serviceTitle)}#enquiry`);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {TRAVEL_SERVICES.map((service, idx) => (
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
          className="group bg-white rounded-md border border-[#E5E3DC] p-7 hover:border-[#D6B77A] transition-colors duration-200 flex flex-col justify-between gap-6"
        >
          <div>
            <span className="font-serif text-sm font-semibold text-[#BC9958] tabular-nums">
              {service.number}.
            </span>
            <h3 className="font-serif text-2xl font-semibold text-[#111111] mt-2 tracking-tight">
              {service.title}
            </h3>
            <p className="mt-2.5 text-sm text-[#4B5563] leading-relaxed">{service.summary}</p>
            {showDetails && (
              <p className="mt-3 text-sm text-[#4B5563]/90 leading-relaxed pt-3 border-t border-[#F5F5F2]">
                {service.details}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-[#F5F5F2] flex items-center justify-between">
            <span className="text-xs text-[#4B5563]">Confirmed upon consultation</span>
            <button
              type="button"
              onClick={() => handleSelectService(service.title)}
              className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#101820] hover:text-[#BC9958] transition-colors cursor-pointer"
            >
              <span>Book Service</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
