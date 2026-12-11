'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FLEET_VEHICLES } from '@/lib/data';

export function FleetShowcase() {
  const router = useRouter();

  const handleBookVehicle = (vehicleName: string) => {
    const panel = document.getElementById('booking-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-prefill-booking', { detail: { vehicle: vehicleName } })
      );
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: vehicleName })
      );
      return;
    }

    router.push(`/contact?destination=${encodeURIComponent(vehicleName)}#enquiry`);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6B77A] mb-2.5">
            Chauffeur Fleet
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white tracking-tight leading-tight text-balance">
            THE RIGHT RIDE FOR{' '}
            <span className="italic font-normal text-[#D6B77A]">EVERY JOURNEY</span>
          </h2>
        </div>
        <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
          Clean, well-maintained vehicles matched to your group size and route—whether navigating New Delhi or ascending Himalayan highways.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {FLEET_VEHICLES.map((vehicle, idx) => (
          <motion.article
            key={vehicle.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="group bg-[#101820] border border-white/10 rounded-md overflow-hidden flex flex-col justify-between hover:border-[#D6B77A]/60 transition-colors duration-200"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                <Image
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101820] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#D6B77A] font-medium">
                  {vehicle.categoryLabel}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-white tracking-tight">
                  {vehicle.name}
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">{vehicle.summary}</p>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-5 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-white/60">{vehicle.idealFor}</span>
              <button
                type="button"
                onClick={() => handleBookVehicle(vehicle.name)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#D6B77A] text-[#111111] hover:bg-[#E3C88E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Enquire</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
