'use client';

import { useState, useRef } from 'react';
import { Star, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/config';

export function TestimonialsSection() {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [experience, setExperience] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingRef.current) {
      return;
    }
    setError(null);

    if (name.trim().length < 2 || name.trim().length > 120) {
      setError('Please enter your name (2–120 characters).');
      return;
    }
    if (experience.trim().length < 10) {
      setError('Please share at least 10 characters about your ride or journey.');
      return;
    }
    if (experience.trim().length > 2000) {
      setError('Feedback must be 2000 characters or fewer.');
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'feedback',
          fullName: name.trim(),
          phone: '',
          destination: destination.trim() || 'Recent Journey',
          travelDate: '',
          travellers: 1,
          message: experience.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        sheetsSynced?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.sheetsSynced) {
        throw new Error(data.error || 'Unable to submit feedback right now.');
      }
      setSubmitted(true);
      setName('');
      setDestination('');
      setExperience('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-5 space-y-5">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BC9958]">
          Verified Feedback
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111111] tracking-tight text-balance">
          What Our{' '}
          <span className="italic font-normal text-[#101820]">Travellers</span> Say
        </h2>
        <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed">
          We publish only genuine, verified feedback from guests who have travelled with {BUSINESS_INFO.name}.
        </p>

        <div className="bg-[#101820] text-white rounded-md border border-[#D6B77A]/25 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-white tabular-nums">
                  {BUSINESS_INFO.rating}
                </span>
                <span className="text-sm text-white/60">/ 5.0</span>
              </div>
              <p className="text-sm text-white/75 mt-1 tabular-nums">
                Based on {BUSINESS_INFO.reviewCount} verified reviews
              </p>
            </div>
            <div className="flex items-center gap-1 text-[#D6B77A]" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#D6B77A]" aria-hidden="true" />
              ))}
            </div>
          </div>
          <p className="text-xs text-white/65 pt-3 border-t border-white/10">
            Travelled with our chauffeurs recently? Share your honest experience using the form alongside.
          </p>
        </div>
      </div>

      <div className="lg:col-span-7 bg-white rounded-md border border-[#E5E3DC] p-6 sm:p-8 shadow-sm">
        <h3 className="font-serif text-2xl font-semibold text-[#111111]">
          Share Your Travel Experience
        </h3>
        <p className="mt-1.5 text-sm text-[#4B5563]">
          Your review helps future passengers book with confidence.
        </p>

        {submitted ? (
          <div className="mt-6 p-5 rounded-sm bg-[#FAF9F6] border border-[#E5E3DC] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#101820] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium text-[#111111]">
                Thank you for sharing your travel experience with {BUSINESS_INFO.name}.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#BC9958] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
              >
                Write another note
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="exp-name"
                  className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
                >
                  Your Name <span className="text-[#BC9958]">*</span>
                </label>
                <input
                  id="exp-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="Enter your full name"
                  required
                  className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E3DC] bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white"
                />
              </div>
              <div>
                <label
                  htmlFor="exp-dest"
                  className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
                >
                  Route or Destination
                </label>
                <input
                  id="exp-dest"
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g. Delhi Airport, Shimla, Jaipur"
                  className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E3DC] bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="exp-note"
                className="block text-xs font-medium uppercase tracking-wider text-[#111111] mb-1.5"
              >
                Your Experience <span className="text-[#BC9958]">*</span>
              </label>
              <textarea
                id="exp-note"
                rows={3}
                value={experience}
                onChange={(e) => {
                  setExperience(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Tell us about your chauffeur, vehicle comfort, and journey..."
                required
                className="w-full px-3.5 py-2.5 text-sm rounded-sm border border-[#E5E3DC] bg-[#FAF9F6] text-[#111111] focus:outline-none focus:border-[#D6B77A] focus:bg-white"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 text-xs text-red-700 bg-red-50 border border-red-200 rounded-sm px-3 py-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-[#101820] text-[#D6B77A] hover:bg-[#111111] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <span>{submitting ? 'Submitting...' : 'Share Your Experience'}</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
