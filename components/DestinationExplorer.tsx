'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, MapPin, X } from 'lucide-react';
import { CAMPAIGN_DESTINATIONS, DESTINATIONS, type DestinationItem } from '@/lib/data';
import { DestinationArtwork } from '@/components/DestinationArtwork';

interface DestinationExplorerProps {
  initialScope?: 'Featured' | 'All' | 'Domestic' | 'International';
  showFilter?: boolean;
  heading?: string;
  subheading?: string;
  onSelectEnquiry?: (destinationName: string) => void;
}

export function DestinationExplorer({
  initialScope = 'Featured',
  showFilter = true,
  heading = 'DISCOVER YOUR NEXT DESTINATION',
  subheading = 'Suggested outstation circuits and holiday routes departing New Delhi—each journey is customized around your dates and vehicle preference.',
  onSelectEnquiry,
}: DestinationExplorerProps) {
  const router = useRouter();
  const [scope, setScope] = useState<'Featured' | 'All' | 'Domestic' | 'International'>(
    initialScope
  );
  const [activeDetail, setActiveDetail] = useState<DestinationItem | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!activeDetail) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDetail(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeDetail]);

  const filtered =
    scope === 'Featured'
      ? CAMPAIGN_DESTINATIONS
      : scope === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((dest) => dest.scope === scope);

  const handleEnquire = (destinationName: string) => {
    setActiveDetail(null);
    if (onSelectEnquiry) {
      onSelectEnquiry(destinationName);
      return;
    }
    const target = document.getElementById('enquiry');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('malkeet-select-destination', { detail: destinationName })
      );
      window.dispatchEvent(
        new CustomEvent('malkeet-prefill-booking', { detail: { destination: destinationName } })
      );
    } else {
      router.push(`/contact?destination=${encodeURIComponent(destinationName)}#enquiry`);
    }
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2.5">
            Curated Routes &amp; Escapes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#111111] tracking-tight leading-tight text-balance">
            {heading}
          </h2>
          <p className="mt-3 text-[#4B5563] text-sm sm:text-base leading-relaxed">{subheading}</p>
        </div>

        {showFilter && (
          <div
            role="tablist"
            aria-label="Filter destinations"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E5E3DC] rounded-sm self-start lg:self-auto"
          >
            {(['Featured', 'Domestic', 'International', 'All'] as const).map((tab) => {
              const active = scope === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="destinations-grid-panel"
                  onClick={() => setScope(tab)}
                  className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#101820] text-[#D6B77A]'
                      : 'text-[#111111]/75 hover:text-[#111111]'
                  }`}
                >
                  {tab === 'Featured' ? 'North & Royal' : tab}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Campaign-style Photographic Cards */}
      <div
        id="destinations-grid-panel"
        role={showFilter ? 'tabpanel' : undefined}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((dest, idx) => (
          <motion.article
            key={dest.slug}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="group relative bg-[#101820] rounded-md overflow-hidden border border-[#E5E3DC] flex flex-col"
          >
            <div className="relative aspect-[4/5] sm:aspect-[4/4.3] w-full overflow-hidden">
              <DestinationArtwork
                src={dest.image}
                alt={dest.imageAlt}
                title={dest.name}
                imagePosition={dest.imagePosition}
              />
              {/* Luxury campaign overlay gradient */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white space-y-3">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#D6B77A]">
                  <span>{dest.scope}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dest.region}</span>
                </div>

                <div>
                  <h3 className="font-serif text-3xl font-semibold tracking-tight text-white">
                    {dest.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-white/80 leading-relaxed line-clamp-2">
                    {dest.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveDetail(dest)}
                    className="text-xs font-medium uppercase tracking-wider text-white/85 hover:text-[#D6B77A] transition-colors cursor-pointer py-1.5"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEnquire(dest.name)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#D6B77A] text-[#111111] hover:bg-[#E3C88E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Enquire</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Destination Details Modal */}
      <AnimatePresence>
        {activeDetail && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dest-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/80 backdrop-blur-sm"
            onClick={() => setActiveDetail(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-md max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#E5E3DC]"
            >
              <div className="relative aspect-[16/9] w-full">
                <DestinationArtwork
                  src={activeDetail.image}
                  alt={activeDetail.imageAlt}
                  title={activeDetail.name}
                  imagePosition={activeDetail.imagePosition}
                />
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setActiveDetail(null)}
                  aria-label="Close destination details"
                  className="absolute top-3 right-3 w-10 h-10 rounded-sm bg-[#111111]/80 text-white hover:bg-[#111111] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#4B5563] mb-1.5">
                    <span>Suggested {activeDetail.scope} Destination</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#BC9958]" aria-hidden="true" />
                      {activeDetail.region}
                    </span>
                  </div>
                  <h3
                    id="dest-modal-title"
                    className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]"
                  >
                    {activeDetail.name}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                  {activeDetail.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#F5F5F2]">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#101820] mb-2">
                      Suggested Highlights
                    </h4>
                    <ul className="space-y-1.5 text-sm text-[#4B5563]">
                      {activeDetail.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#D6B77A] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#101820] mb-2">
                      Travel Planning Notes
                    </h4>
                    <p className="text-sm text-[#4B5563] flex items-start gap-2">
                      <Calendar className="w-4 h-4 text-[#BC9958] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Preferred Season: {activeDetail.bestSeason}</span>
                    </p>
                    <p className="mt-2 text-xs text-[#4B5563]/85">
                      Custom taxi, Innova Crysta, and hotel quotes prepared upon enquiry.
                    </p>
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveDetail(null)}
                    className="px-4 py-2.5 text-sm font-medium text-[#4B5563] hover:text-[#111111] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleEnquire(activeDetail.name)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] transition-colors cursor-pointer"
                  >
                    <span>Plan Trip to {activeDetail.name}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
