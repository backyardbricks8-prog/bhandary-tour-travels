'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PACKAGE_CATEGORIES } from '@/lib/data';
import { DestinationArtwork } from '@/components/DestinationArtwork';

const FILTER_OPTIONS = [
  'All',
  'Domestic Holidays',
  'International Holidays',
  'Family Trips',
  'Honeymoon Trips',
  'Weekend Getaways',
] as const;

interface PackagesSectionProps {
  initialCategory?: string;
}

export function PackagesSection({ initialCategory = 'All' }: PackagesSectionProps) {
  const router = useRouter();
  const validInitial = FILTER_OPTIONS.includes(initialCategory as (typeof FILTER_OPTIONS)[number])
    ? initialCategory
    : 'All';
  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial);

  const visiblePackages =
    selectedCategory === 'All'
      ? PACKAGE_CATEGORIES
      : PACKAGE_CATEGORIES.filter((pkg) => pkg.category === selectedCategory);

  const handleEnquire = (packageTitle: string) => {
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: packageTitle })
      );
    } else {
      router.push(`/contact?destination=${encodeURIComponent(packageTitle)}#enquiry`);
    }
  };

  return (
    <div>
      <div className="flex flex-col gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2.5">
            Tailored Holidays
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight text-balance">
            Find Your Perfect{' '}
            <span className="italic font-normal text-[#101820]">Holiday</span>
          </h2>
          <p className="mt-3 text-[#4B5563] text-sm sm:text-base leading-relaxed">
            Every trip is arranged around your group size, vehicle preference, hotel tier, and travel dates.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Holiday package categories"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#E5E3DC] rounded-sm self-start"
        >
          {FILTER_OPTIONS.map((category) => {
            const active = selectedCategory === category;
            return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="packages-grid-panel"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#101820] text-[#D6B77A]'
                      : 'text-[#111111]/75 hover:text-[#111111]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

      <div
        id="packages-grid-panel"
        role="tabpanel"
        aria-label={`${selectedCategory} packages`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {visiblePackages.map((pkg, idx) => (
          <motion.article
            key={pkg.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={`group bg-white rounded-md border border-[#E5E3DC] overflow-hidden hover:border-[#D6B77A] transition-colors duration-200 flex flex-col ${
              visiblePackages.length === 5 && idx === 0 ? 'lg:col-span-2' : ''
            }`}
          >
            <div
              className={`relative w-full overflow-hidden ${
                visiblePackages.length === 5 && idx === 0
                  ? 'aspect-[16/9] lg:aspect-[21/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              <DestinationArtwork src={pkg.image} alt={pkg.imageAlt} title={pkg.title} />
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563] mb-2">
                  <span className="font-medium text-[#101820]">{pkg.sampleDestinations}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pkg.durationPlaceholder}</span>
                </div>
                <h3 className="font-serif text-2xl font-semibold text-[#111111] tracking-tight">
                  {pkg.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">{pkg.description}</p>
              </div>

              <div className="pt-4 border-t border-[#F5F5F2] flex items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#4B5563] block">
                    Consultation
                  </span>
                  <span className="text-sm font-semibold text-[#111111]">{pkg.priceLabel}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleEnquire(`${pkg.title} (${pkg.sampleDestinations})`)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
