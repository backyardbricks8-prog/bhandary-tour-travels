'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, getPublicContactConfig } from '@/lib/config';

export function WhatsAppFloatingButton() {
  const pathname = usePathname();
  const contact = getPublicContactConfig();
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappDigits,
    'Hello Malkeet Tour & Travel, I would like assistance booking a ride or tour.'
  );

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#101820] text-white shadow-xl border border-[#D6B77A]/60 hover:bg-[#111111] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
      >
        <MessageCircle className="w-5 h-5 text-[#D6B77A] shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap hidden sm:inline">
          WhatsApp
        </span>
      </a>
    );
  }

  const fallbackHref = pathname === '/' ? '#booking-panel' : '/contact#enquiry';

  return (
    <Link
      href={fallbackHref}
      aria-label="Open ride booking form"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#101820] text-white shadow-xl border border-[#D6B77A]/60 hover:bg-[#111111] transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
    >
      <MessageCircle className="w-5 h-5 text-[#D6B77A] shrink-0" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-wider whitespace-nowrap hidden sm:inline">
        Book Ride
      </span>
    </Link>
  );
}
