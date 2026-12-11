import Link from 'next/link';
import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink, Instagram } from 'lucide-react';
import { BUSINESS_INFO, getPublicContactConfig, buildWhatsAppUrl } from '@/lib/config';

export function SiteFooter() {
  const contact = getPublicContactConfig();
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappDigits,
    'Hello Malkeet Tour & Travel, I would like to book a ride or enquire about a travel plan.'
  );

  return (
    <footer className="bg-[#111111] text-[#F5F5F2] mt-auto border-t border-[#D6B77A]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <div>
              <h2 className="font-serif text-xl font-semibold tracking-wider text-white">
                {BUSINESS_INFO.brandUpper}
              </h2>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D6B77A] mt-1.5">
                {BUSINESS_INFO.subtitle}
              </p>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Chauffeur-driven Innova Crysta, Executive Sedans, Tempo Travellers, and personalized domestic &amp; international tours from New Delhi.
            </p>
            <div className="pt-1 text-xs text-white/60 flex items-center gap-2">
              <span className="tabular-nums font-semibold text-[#D6B77A]">
                {BUSINESS_INFO.rating} Rating
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{BUSINESS_INFO.reviewCount} verified reviews</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B77A] mb-4">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Travel Services
                </Link>
              </li>
              <li>
                <Link href="/domestic-tours" className="hover:text-white transition-colors">
                  Domestic Tours
                </Link>
              </li>
              <li>
                <Link href="/international-tours" className="hover:text-white transition-colors">
                  International Tours
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services & Travel Categories */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B77A] mb-4">
              Chauffeur &amp; Tours
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Delhi Local &amp; Airport Taxi
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Toyota Innova Crysta Booking
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Tempo Traveller Tours
                </Link>
              </li>
              <li>
                <Link href="/packages?category=Domestic+Holidays" className="hover:text-white transition-colors">
                  Shimla, Manali &amp; Rajasthan
                </Link>
              </li>
              <li>
                <Link href="/packages?category=International+Holidays" className="hover:text-white transition-colors">
                  International Holidays
                </Link>
              </li>
            </ul>
          </div>

          {/* Office Address & Direct Channels */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6B77A]">
              New Delhi Office
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D6B77A] shrink-0 mt-1" aria-hidden="true" />
                <p className="leading-relaxed">{BUSINESS_INFO.address}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D6B77A] shrink-0" aria-hidden="true" />
                <span>Closing time: {BUSINESS_INFO.closingTime}</span>
              </div>

              {contact.phone && contact.phoneHref && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D6B77A] shrink-0" aria-hidden="true" />
                  <a href={contact.phoneHref} className="hover:text-white underline underline-offset-4">
                    {contact.phone}
                  </a>
                </div>
              )}

              {contact.email && contact.emailHref && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D6B77A] shrink-0" aria-hidden="true" />
                  <a href={contact.emailHref} className="hover:text-white underline underline-offset-4">
                    {contact.email}
                  </a>
                </div>
              )}

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <Link
                    href="/contact#enquiry"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </Link>
                )}

                {contact.instagramUrl && (
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D6B77A] hover:text-white transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {new Date().getUTCFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms and Conditions
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Office &amp; Booking Desk
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-white/65 tracking-wide">
          Developed by{' '}
          <a
            href="https://www.instagram.com/falconmedia.india/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#D6B77A] hover:text-[#E3C88E] transition-colors duration-200 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A] rounded-sm"
          >
            Falcon Media
          </a>
        </p>
      </div>
    </footer>
  );
}
