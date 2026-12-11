'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_VEHICLE_IMAGE } from '@/lib/data';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const vehicleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !sectionRef.current || !vehicleRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        vehicleRef.current,
        { scale: 1.03 },
        {
          scale: 1.0,
          duration: 2.2,
          ease: 'power2.out',
        }
      );

      gsap.to(vehicleRef.current, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[86vh] lg:min-h-[92vh] flex items-center overflow-hidden bg-[#111111] pt-16 sm:pt-20 pb-20 sm:pb-24"
    >
      {/* Dramatic Studio Innova Crysta Photography */}
      <div
        ref={vehicleRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={HERO_VEHICLE_IMAGE.src}
          alt={HERO_VEHICLE_IMAGE.alt}
          fill
          priority
          referrerPolicy="no-referrer"
          sizes="100vw"
          className="object-cover object-center lg:object-[72%_55%]"
        />
      </div>

      {/* Subtle warm champagne gold studio rim glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 72% 48%, rgba(214, 183, 122, 0.14) 0%, rgba(17, 17, 17, 0) 52%)',
        }}
      />

      {/* Directional obsidian scrim ensuring crisp headline legibility while showcasing the Innova Crysta */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/70 to-[#111111]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-[#111111]/55"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D6B77A] font-medium mb-5"
          >
            Chauffeur Taxi &amp; Bespoke Travel · New Delhi
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif font-semibold text-white tracking-tight leading-[1.04] text-balance"
            style={{ fontSize: 'clamp(2.1rem, 4.9vw, 4.4rem)' }}
          >
            TRAVEL IN COMFORT.
            <span className="block italic font-normal text-[#D6B77A] mt-1">
              ARRIVE IN STYLE.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-[#F5F5F2]/85 leading-relaxed max-w-lg"
          >
            Premium taxi services for local journeys, outstation travel and unforgettable holidays.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="#booking-panel"
              className="inline-flex items-center gap-2.5 px-5 sm:px-7 py-3.5 rounded-sm bg-[#D6B77A] hover:bg-[#E3C88E] text-[#111111] font-semibold text-xs sm:text-sm tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
            >
              <span>BOOK YOUR RIDE</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <Link
              href="#services"
              className="inline-flex items-center gap-2.5 px-5 sm:px-7 py-3.5 rounded-sm border border-white/35 bg-white/5 hover:bg-white/15 backdrop-blur-sm text-white font-medium text-xs sm:text-sm tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
            >
              <span>EXPLORE OUR SERVICES</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
