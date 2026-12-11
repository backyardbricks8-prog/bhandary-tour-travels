import { MapPin, Clock, Phone, Mail, MessageCircle, ExternalLink, Instagram } from 'lucide-react';
import Link from 'next/link';
import { BUSINESS_INFO, getPublicContactConfig, buildWhatsAppUrl } from '@/lib/config';
import { OfficeMap } from '@/components/OfficeMap';
import { EnquiryForm } from '@/components/EnquiryForm';

interface ContactSectionProps {
  mapsApiKey: string;
  initialDestination?: string;
  showForm?: boolean;
}

export function ContactSection({
  mapsApiKey,
  initialDestination = '',
  showForm = true,
}: ContactSectionProps) {
  const contact = getPublicContactConfig();
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappDigits,
    'Hello Malkeet Tour & Travel, I would like to book a taxi or enquire about a tour.'
  );

  return (
    <div className="space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Luxury Chauffeur & Travel Office Details */}
        <div className="lg:col-span-5 bg-[#101820] text-white rounded-md border border-[#D6B77A]/25 p-7 sm:p-9 shadow-xl flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6B77A] mb-2">
                Direct Booking Desk
              </p>
              <h2 className="font-serif text-3xl font-semibold tracking-tight text-white">
                Visit or Connect With Us
              </h2>
              <p className="mt-2 text-sm text-white/70">
                {BUSINESS_INFO.name} · {BUSINESS_INFO.shortLocation}
              </p>
            </div>

            {/* Prominent Phone Callout */}
            <div className="p-4 rounded-sm bg-[#111111]/80 border border-[#D6B77A]/35">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#D6B77A] mb-1.5">
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>24/7 Booking &amp; Dispatch Line</span>
              </div>
              {contact.phone && contact.phoneHref ? (
                <a
                  href={contact.phoneHref}
                  className="font-serif text-2xl font-semibold text-white hover:text-[#D6B77A] transition-colors inline-block"
                >
                  {contact.phone}
                </a>
              ) : (
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <p className="text-sm text-white/80">
                    Request a callback via the booking form or WhatsApp desk.
                  </p>
                  <Link
                    href="#enquiry"
                    className="text-xs font-semibold uppercase tracking-wider text-[#D6B77A] underline underline-offset-4 hover:text-white"
                  >
                    Request Call
                  </Link>
                </div>
              )}
            </div>

            <div className="space-y-4 pt-2 border-t border-white/10 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D6B77A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-medium text-white block">Office Address</span>
                  <p className="text-white/75 mt-0.5 leading-relaxed">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#D6B77A] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="font-medium text-white block">Office Hours</span>
                  <p className="text-white/75 mt-0.5">Closing time: {BUSINESS_INFO.closingTime}</p>
                </div>
              </div>

              {contact.email && contact.emailHref && (
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#D6B77A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-medium text-white block">Email</span>
                    <a
                      href={contact.emailHref}
                      className="text-white/85 underline underline-offset-4 hover:text-[#D6B77A] mt-0.5 inline-block"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-5 border-t border-white/10 flex flex-wrap gap-3">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#D6B77A] text-[#111111] hover:bg-[#E3C88E] transition-colors whitespace-nowrap"
            >
              <span>Google Maps Directions</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm border border-white/25 text-white hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D6B77A]" aria-hidden="true" />
                <span>WhatsApp Booking</span>
              </a>
            ) : (
              <Link
                href="#enquiry"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm border border-white/25 text-white hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#D6B77A]" aria-hidden="true" />
                <span>Enquire Online</span>
              </Link>
            )}

            {contact.instagramUrl && (
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm border border-white/25 text-white hover:border-[#D6B77A] hover:text-[#D6B77A] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-[#D6B77A]" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            )}
          </div>
        </div>

        {/* Interactive Google Map */}
        <div className="lg:col-span-7">
          <OfficeMap mapsApiKey={mapsApiKey} />
        </div>
      </div>

      {showForm && (
        <div id="enquiry" className="scroll-mt-24 pt-4">
          <div className="max-w-2xl mb-7">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958] mb-2">
              Reservations &amp; Custom Tours
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight text-balance">
              Plan Your Ride or Holiday
            </h2>
            <p className="mt-2 text-[#4B5563] text-sm sm:text-base">
              Share your pickup city, destination, preferred vehicle, and dates—our dispatch desk will respond promptly.
            </p>
          </div>
          <EnquiryForm initialDestination={initialDestination} />
        </div>
      )}
    </div>
  );
}
