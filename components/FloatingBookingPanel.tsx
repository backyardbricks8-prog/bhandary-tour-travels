'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getLocalTodayDateString,
  getPublicContactConfig,
  isValidPhoneNumber,
} from '@/lib/config';

const TRIP_TYPES = [
  'Delhi Local Taxi',
  'Outstation Taxi',
  'Innova Booking',
  'Tempo Traveller',
  'Airport Transfers',
  'Family & Group Travel',
  'Holiday Tour',
];

const VEHICLE_OPTIONS = [
  'Toyota Innova Crysta',
  'Executive Chauffeur Sedan',
  'Executive Tempo Traveller',
  'Flexible / Recommend Vehicle',
];

export function FloatingBookingPanel() {
  const [tripType, setTripType] = useState(TRIP_TYPES[0]);
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [vehicle, setVehicle] = useState(VEHICLE_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dispatchUnavailable, setDispatchUnavailable] = useState(false);

  const dateRef = useRef<HTMLInputElement | null>(null);
  const destinationRef = useRef<HTMLInputElement | null>(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (dateRef.current) {
      dateRef.current.min = getLocalTodayDateString();
    }
  }, []);

  useEffect(() => {
    const onSelect = (event: Event) => {
      const custom = event as CustomEvent<
        { service?: string; destination?: string; vehicle?: string } | string
      >;
      if (typeof custom.detail === 'string') {
        setDestination(custom.detail);
      } else if (custom.detail) {
        if (custom.detail.service && TRIP_TYPES.includes(custom.detail.service)) {
          setTripType(custom.detail.service);
        }
        if (custom.detail.destination) {
          setDestination(custom.detail.destination);
        }
        if (custom.detail.vehicle && VEHICLE_OPTIONS.includes(custom.detail.vehicle)) {
          setVehicle(custom.detail.vehicle);
        }
      }
      setSubmitted(false);
      setError(null);
      setDispatchUnavailable(false);
      destinationRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener('malkeet-prefill-booking', onSelect);
    return () => window.removeEventListener('malkeet-prefill-booking', onSelect);
  }, []);

  const contact = getPublicContactConfig();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) {
      return;
    }
    setError(null);
    setDispatchUnavailable(false);

    if (destination.trim().length < 2) {
      setError('Please enter your pickup area or destination.');
      return;
    }
    const today = getLocalTodayDateString();
    if (!travelDate || travelDate < today) {
      setError('Please select a valid upcoming travel date.');
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setError('Please enter a valid 10–15 digit phone number.');
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'enquiry',
          fullName: `Quick Ride Request (${tripType})`,
          phone: phone.trim(),
          destination: `${tripType} — ${destination.trim()}`,
          travelDate,
          travellers: 2,
          message: `Preferred Vehicle: ${vehicle}`,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sheetsSynced?: boolean;
        code?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.sheetsSynced) {
        if (res.status === 503 || data.code === 'DISPATCH_NOT_CONFIGURED') {
          setDispatchUnavailable(true);
        }
        throw new Error(data.error || 'Could not submit booking request.');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send request right now.');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappDigits,
    `Hello Malkeet Tour & Travel, I would like to book ${tripType} (${vehicle})${destination ? ` to/from ${destination}` : ''}${travelDate ? ` on ${travelDate}` : ''}.`
  );

  return (
    <div
      id="booking-panel"
      className="scroll-mt-24 relative z-20 -mt-12 sm:-mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    >
      <div className="bg-[#101820]/95 backdrop-blur-xl border border-[#D6B77A]/35 rounded-md shadow-2xl p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-white/10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D6B77A] font-medium block">
              Instant Chauffeur Dispatch
            </span>
            <h2 className="font-serif text-lg sm:text-xl text-white font-medium mt-0.5">
              Reserve Your Vehicle or Outstation Journey
            </h2>
          </div>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-[#D6B77A] hover:text-white transition-colors self-start sm:self-auto"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Quick WhatsApp Booking</span>
            </a>
          )}
        </div>

        {submitted ? (
          <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#D6B77A] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium text-white">
                  Thank you! Your travel enquiry has been received.
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  Our dispatch desk will confirm availability for {tripType} ({vehicle}) shortly.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setDestination('');
                setPhone('');
                setError(null);
              }}
              className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border border-[#D6B77A]/50 text-[#D6B77A] hover:bg-[#D6B77A] hover:text-[#111111] transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
            >
              New Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
              <div className="lg:col-span-2">
                <label
                  htmlFor="quick-trip-type"
                  className="block text-[11px] uppercase tracking-wider text-white/80 mb-1.5"
                >
                  Service
                </label>
                <select
                  id="quick-trip-type"
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm bg-[#111111]/85 border border-white/15 text-white focus:outline-none focus:border-[#D6B77A] transition-colors"
                >
                  {TRIP_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#101820] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-3">
                <label
                  htmlFor="quick-destination"
                  className="block text-[11px] uppercase tracking-wider text-white/80 mb-1.5"
                >
                  Pickup / Destination
                </label>
                <input
                  ref={destinationRef}
                  id="quick-destination"
                  type="text"
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="e.g. IGI Airport, Shimla, Jaipur"
                  required
                  className="w-full h-11 px-3.5 text-sm rounded-sm bg-[#111111]/85 border border-white/15 text-white placeholder:text-white/55 focus:outline-none focus:border-[#D6B77A] transition-colors"
                />
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="quick-date"
                  className="block text-[11px] uppercase tracking-wider text-white/80 mb-1.5"
                >
                  Travel Date
                </label>
                <input
                  ref={dateRef}
                  id="quick-date"
                  type="date"
                  value={travelDate}
                  onChange={(e) => {
                    setTravelDate(e.target.value);
                    if (error) setError(null);
                  }}
                  required
                  className="w-full h-11 px-3 text-sm rounded-sm bg-[#111111]/85 border border-white/15 text-white focus:outline-none focus:border-[#D6B77A] transition-colors tabular-nums [color-scheme:dark]"
                />
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="quick-vehicle"
                  className="block text-[11px] uppercase tracking-wider text-white/80 mb-1.5"
                >
                  Vehicle
                </label>
                <select
                  id="quick-vehicle"
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  className="w-full h-11 px-3 text-sm rounded-sm bg-[#111111]/85 border border-white/15 text-white focus:outline-none focus:border-[#D6B77A] transition-colors"
                >
                  {VEHICLE_OPTIONS.map((v) => (
                    <option key={v} value={v} className="bg-[#101820] text-white">
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="quick-phone"
                  className="block text-[11px] uppercase tracking-wider text-white/80 mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="quick-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="+91 98XXXXXXXX"
                  required
                  className="w-full h-11 px-3.5 text-sm rounded-sm bg-[#111111]/85 border border-white/15 text-white placeholder:text-white/55 focus:outline-none focus:border-[#D6B77A] transition-colors"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-11 px-4 inline-flex items-center justify-center gap-1.5 rounded-sm bg-[#D6B77A] hover:bg-[#E3C88E] text-[#111111] font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <>
                      <span>Book</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs text-amber-100 bg-amber-950/70 border border-amber-500/40 rounded-sm px-3.5 py-2.5"
              >
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-[#D6B77A] mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
                {dispatchUnavailable && (
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#D6B77A] underline underline-offset-2 hover:text-white"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}
                    {contact.phone && contact.phoneHref && (
                      <a
                        href={contact.phoneHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#D6B77A] underline underline-offset-2 hover:text-white"
                      >
                        <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Call {contact.phone}</span>
                      </a>
                    )}
                    {!whatsappUrl && !contact.phoneHref && (
                      <Link
                        href="/contact"
                        className="font-semibold text-[#D6B77A] underline underline-offset-2 hover:text-white"
                      >
                        View Office Location
                      </Link>
                    )}
                  </div>
                )}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
