'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO } from '@/lib/config';

const PRIMARY_NAV = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Destinations', href: '/#destinations' },
  { label: 'Packages', href: '/packages' },
  { label: 'Contact', href: '/contact' },
];

const MOBILE_ALL_ROUTES = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Travel Services', href: '/services' },
  { label: 'Domestic Tours', href: '/domestic-tours' },
  { label: 'International Tours', href: '/international-tours' },
  { label: 'Tour Packages', href: '/packages' },
  { label: 'Contact Us', href: '/contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenForPath(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isHome = pathname === '/';
  const bookingHref = isHome ? '#booking-panel' : '/contact#enquiry';

  return (
    <header
      className={`${
        isHome ? 'fixed' : 'sticky'
      } top-0 inset-x-0 z-40 transition-all duration-300 border-b ${
        scrolled || !isHome
          ? 'bg-[#101820]/95 backdrop-blur-md border-white/10 shadow-lg'
          : 'bg-gradient-to-b from-[#111111]/85 via-[#111111]/45 to-transparent border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          className="font-serif text-sm sm:text-lg font-semibold tracking-wider text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A] rounded-sm"
        >
          {BUSINESS_INFO.brandUpper}
        </Link>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-sm font-medium text-white/80"
        >
          {PRIMARY_NAV.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : !item.href.startsWith('/#') && pathname.startsWith(item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D6B77A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A] rounded-sm ${
                  isActive ? 'text-white font-semibold' : ''
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D6B77A]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Champagne Gold Booking Action + Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={bookingHref}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#111111] bg-[#D6B77A] hover:bg-[#E3C88E] rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101820]"
          >
            Book Your Ride
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#101820] border-t border-white/10 px-4 py-5 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {MOBILE_ALL_ROUTES.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenForPath(null)}
                    className={`px-3 py-3 rounded-sm text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/10 text-[#D6B77A] font-semibold'
                        : 'text-white/85 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3 mt-2 border-t border-white/10">
                <Link
                  href={bookingHref}
                  onClick={() => setOpenForPath(null)}
                  className="w-full inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#111111] bg-[#D6B77A] hover:bg-[#E3C88E] rounded-sm transition-colors"
                >
                  Book Your Ride
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
