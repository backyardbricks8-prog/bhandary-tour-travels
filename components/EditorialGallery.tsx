'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '@/lib/data';

export function EditorialGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
      {GALLERY_ITEMS.map((item, idx) => {
        const spanClass =
          item.aspect === 'wide' ? 'md:col-span-12 lg:col-span-6' : 'md:col-span-6 lg:col-span-3';
        return (
          <motion.figure
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative overflow-hidden rounded-md border border-[#E5E3DC] bg-[#101820] ${spanClass}`}
          >
            <div className="relative h-72 sm:h-80 w-full overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                referrerPolicy="no-referrer"
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/25 to-transparent"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#D6B77A] block">
                  {item.location}
                </span>
                <span className="font-serif text-xl font-medium mt-1 block">
                  {item.title}
                </span>
              </figcaption>
            </div>
          </motion.figure>
        );
      })}
    </div>
  );
}
