'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, Send, Loader2, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getLocalTodayDateString,
  getPublicContactConfig,
  isValidPhoneNumber,
} from '@/lib/config';

interface EnquiryFormProps {
  initialDestination?: string;
  compact?: boolean;
}

interface FieldErrors {
  fullName?: string;
  phone?: string;
  destination?: string;
  travelDate?: string;
  travellers?: string;
  message?: string;
}

export function EnquiryForm({ initialDestination = '', compact = false }: EnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(initialDestination);
  const [prevInitialDestination, setPrevInitialDestination] = useState(initialDestination);
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [dispatchUnavailable, setDispatchUnavailable] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const submittingRef = useRef(false);

  if (initialDestination !== prevInitialDestination) {
    setPrevInitialDestination(initialDestination);
    if (initialDestination) {
      setDestination(initialDestination);
    }
  }

  useEffect(() => {
    if (dateInputRef.current) {
      dateInputRef.current.min = getLocalTodayDateString();
    }
  }, []);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setDestination(customEvent.detail);
        setSubmitted(false);
        setSubmitError(null);
        setDispatchUnavailable(false);
      }
    };
    window.addEventListener('malkeet-select-destination', handler);
    return () => window.removeEventListener('malkeet-select-destination', handler);
  }, []);

  const contact = getPublicContactConfig();

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2 || trimmedName.length > 120) {
      next.fullName = 'Please enter your full name (2–120 characters).';
    }
    if (!isValidPhoneNumber(phone)) {
      next.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    const trimmedDest = destination.trim();
    if (trimmedDest.length < 2 || trimmedDest.length > 160) {
      next.destination = 'Please enter your preferred destination or service.';
    }
    const today = getLocalTodayDateString();
    if (!travelDate) {
      next.travelDate = 'Please select an approximate travel date.';
    } else if (travelDate < today) {
      next.travelDate = 'Travel date cannot be in the past.';
    }
    const travellerNum = Number(travellers);
    if (!Number.isInteger(travellerNum) || travellerNum < 1 || travellerNum > 50) {
      next.travellers = 'Enter a number of travellers between 1 and 50.';
    }
    if (message.trim().length > 2000) {
      next.message = 'Notes must be 2000 characters or fewer.';
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) {
      return;
    }
    setSubmitError(null);
    setDispatchUnavailable(false);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'enquiry',
          fullName: fullName.trim(),
          phone: phone.trim(),
          destination: destination.trim(),
          travelDate,
          travellers: Number(travellers),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        sheetsSynced?: boolean;
        code?: string;
        error?: string;
      };
      if (!response.ok || !data.ok || !data.sheetsSynced) {
        if (response.status === 503 || data.code === 'DISPATCH_NOT_CONFIGURED') {
          setDispatchUnavailable(true);
        }
        throw new Error(data.error || 'Could not submit your enquiry. Please try again.');
      }

      setSubmitted(true);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Network error. Please try again in a moment.'
      );
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFullName('');
    setPhone('');
    setDestination('');
    setTravelDate('');
    setTravellers('2');
    setMessage('');
    setErrors({});
    setSubmitError(null);
    setDispatchUnavailable(false);
  };

  const whatsappQuickUrl = buildWhatsAppUrl(
    contact.whatsappDigits,
    `Hello Malkeet Tour & Travel, I would like to book or enquire about ${destination || 'a journey'}${travelDate ? ` around ${travelDate}` : ''} for ${travellers || '2'} travellers.`
  );

  if (submitted) {
    return (
      <div className="bg-white rounded-md border border-[#E5E3DC] p-8 sm:p-10 shadow-sm text-center space-y-5">
        <div className="w-12 h-12 rounded-sm bg-[#101820] text-[#D6B77A] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
        </div>
        <div className="space-y-2 max-w-md mx-auto">
          <h3 className="font-serif text-2xl font-semibold text-[#111111]">
            Booking Enquiry Received
          </h3>
          <p className="text-base text-[#111111]">
            Thank you! Your travel enquiry has been received.
          </p>
          <p className="text-sm text-[#4B5563]">
            Our travel desk will review your request for{' '}
            <span className="font-medium text-[#101820]">{destination}</span> and contact you shortly.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
          {whatsappQuickUrl && (
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm border border-[#E5E3DC] text-[#111111] hover:border-[#D6B77A] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#BC9958]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white rounded-md border border-[#E5E3DC] shadow-sm ${
        compact ? 'p-6' : 'p-6 sm:p-8 lg:p-10'
      } space-y-5`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-fullName"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Full Name <span className="text-[#BC9958]">*</span>
          </label>
          <input
            id="enquiry-fullName"
            name="fullName"
            type="text"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            placeholder="Your full name"
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'enquiry-fullName-error' : undefined}
            className={`w-full px-4 py-3 text-sm rounded-sm border bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors ${
              errors.fullName ? 'border-red-500' : 'border-[#E5E3DC]'
            }`}
          />
          {errors.fullName && (
            <p
              id="enquiry-fullName-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Phone Number <span className="text-[#BC9958]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder="e.g. +91 98XXXXXXXX"
            required
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            className={`w-full px-4 py-3 text-sm rounded-sm border bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors ${
              errors.phone ? 'border-red-500' : 'border-[#E5E3DC]'
            }`}
          />
          {errors.phone && (
            <p
              id="enquiry-phone-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-destination"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Destination or Service <span className="text-[#BC9958]">*</span>
          </label>
          <input
            id="enquiry-destination"
            name="destination"
            type="text"
            list="destination-suggestions"
            value={destination}
            onChange={(e) => {
              setDestination(e.target.value);
              if (errors.destination) setErrors((prev) => ({ ...prev, destination: undefined }));
            }}
            placeholder="e.g. Innova Crysta to Shimla, Airport Transfer, Jaipur Tour"
            required
            aria-invalid={Boolean(errors.destination)}
            aria-describedby={errors.destination ? 'enquiry-destination-error' : undefined}
            className={`w-full px-4 py-3 text-sm rounded-sm border bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors ${
              errors.destination ? 'border-red-500' : 'border-[#E5E3DC]'
            }`}
          />
          <datalist id="destination-suggestions">
            <option value="Delhi Local Taxi" />
            <option value="Airport Transfers" />
            <option value="Toyota Innova Crysta" />
            <option value="Tempo Traveller" />
            <option value="Shimla" />
            <option value="Manali" />
            <option value="Amritsar" />
            <option value="Jaipur" />
            <option value="Udaipur" />
            <option value="Jaisalmer" />
            <option value="Kashmir" />
            <option value="Dubai" />
          </datalist>
          {errors.destination && (
            <p
              id="enquiry-destination-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.destination}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-date"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Travel Date <span className="text-[#BC9958]">*</span>
          </label>
          <input
            ref={dateInputRef}
            id="enquiry-date"
            name="travelDate"
            type="date"
            value={travelDate}
            onChange={(e) => {
              setTravelDate(e.target.value);
              if (errors.travelDate) setErrors((prev) => ({ ...prev, travelDate: undefined }));
            }}
            required
            aria-invalid={Boolean(errors.travelDate)}
            aria-describedby={errors.travelDate ? 'enquiry-date-error' : undefined}
            className={`w-full px-4 py-3 text-sm rounded-sm border bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors tabular-nums ${
              errors.travelDate ? 'border-red-500' : 'border-[#E5E3DC]'
            }`}
          />
          {errors.travelDate && (
            <p
              id="enquiry-date-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.travelDate}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-travellers"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Number Of Travellers <span className="text-[#BC9958]">*</span>
          </label>
          <input
            id="enquiry-travellers"
            name="travellers"
            type="number"
            min={1}
            max={50}
            value={travellers}
            onChange={(e) => {
              setTravellers(e.target.value);
              if (errors.travellers) setErrors((prev) => ({ ...prev, travellers: undefined }));
            }}
            required
            aria-invalid={Boolean(errors.travellers)}
            aria-describedby={errors.travellers ? 'enquiry-travellers-error' : undefined}
            className={`w-full px-4 py-3 text-sm rounded-sm border bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors tabular-nums ${
              errors.travellers ? 'border-red-500' : 'border-[#E5E3DC]'
            }`}
          />
          {errors.travellers && (
            <p
              id="enquiry-travellers-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.travellers}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="enquiry-message"
            className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
          >
            Trip Notes &amp; Vehicle Preference
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
            }}
            placeholder="Share pickup location, preferred vehicle (Innova Crysta / Sedan / Tempo Traveller), trip duration, or hotel preferences..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
            className="w-full px-4 py-3 text-sm rounded-sm border border-[#E5E3DC] bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white transition-colors"
          />
          {errors.message && (
            <p
              id="enquiry-message-error"
              role="alert"
              className="mt-1.5 text-xs text-red-700 flex items-center gap-1"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex flex-col gap-2.5 text-sm text-red-800 bg-red-50 border border-red-200 rounded-sm px-4 py-3"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{submitError}</span>
          </div>
          {dispatchUnavailable && (
            <div className="flex flex-wrap items-center gap-4 pl-6 text-xs font-semibold uppercase tracking-wider">
              {whatsappQuickUrl && (
                <a
                  href={whatsappQuickUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#101820] underline underline-offset-4 hover:text-[#BC9958]"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>
              )}
              {contact.phone && contact.phoneHref && (
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center gap-1.5 text-[#101820] underline underline-offset-4 hover:text-[#BC9958]"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call {contact.phone}</span>
                </a>
              )}
              {!whatsappQuickUrl && !contact.phoneHref && (
                <Link
                  href="/contact"
                  className="text-[#101820] underline underline-offset-4 hover:text-[#BC9958]"
                >
                  Visit Our Janakpuri Office
                </Link>
              )}
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="w-4 h-4" aria-hidden="true" />
            </>
          )}
        </button>

        {whatsappQuickUrl && (
          <a
            href={whatsappQuickUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#101820] hover:text-[#BC9958] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#BC9958]" aria-hidden="true" />
            <span>Or book via WhatsApp</span>
          </a>
        )}
      </div>
    </form>
  );
}
