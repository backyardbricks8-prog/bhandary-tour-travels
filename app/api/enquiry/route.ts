import { NextRequest, NextResponse } from 'next/server';
import { getBusinessTodayDateString, isValidPhoneNumber } from '@/lib/config';

interface RawEnquiryBody {
  type?: unknown;
  fullName?: unknown;
  phone?: unknown;
  destination?: unknown;
  travelDate?: unknown;
  travellers?: unknown;
  message?: unknown;
}

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const DUPLICATE_WINDOW_MS = 30_000;
const MAX_CACHE_ENTRIES = 1000;

const ipRequests = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

function cleanupExpiredMaps(now: number) {
  if (ipRequests.size > MAX_CACHE_ENTRIES) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const fresh = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, fresh);
      }
    }
  }
  if (recentFingerprints.size > MAX_CACHE_ENTRIES) {
    for (const [key, ts] of recentFingerprints.entries()) {
      if (now - ts >= DUPLICATE_WINDOW_MS) {
        recentFingerprints.delete(key);
      }
    }
  }
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim() || 'unknown';
  }
  return req.headers.get('x-real-ip')?.trim() || 'unknown';
}

function isValidIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return false;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d));
  return (
    parsed.getUTCFullYear() === y &&
    parsed.getUTCMonth() === m - 1 &&
    parsed.getUTCDate() === d
  );
}

function sanitizeSpreadsheetCell(value: string): string {
  const cleaned = value.replace(/\r\n/g, '\n').trim();
  if (!cleaned) return '';
  if (/^[=+\-@\t\r]/.test(cleaned)) {
    return `'${cleaned}`;
  }
  return cleaned;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '[::1]'
  ) {
    return false;
  }

  // Block private / loopback / link-local IPv4 ranges
  const ipv4Match = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const [, a, b] = ipv4Match.map(Number);
    if (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168)
    ) {
      return false;
    }
  }

  return true;
}

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }

  const body = rawBody as RawEnquiryBody;

  if (body.type !== undefined && body.type !== 'enquiry' && body.type !== 'feedback') {
    return NextResponse.json(
      { ok: false, error: 'Invalid submission type.' },
      { status: 400 }
    );
  }

  const type = body.type === 'feedback' ? 'feedback' : 'enquiry';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
  const destination = typeof body.destination === 'string' ? body.destination.trim() : '';
  const travelDate = typeof body.travelDate === 'string' ? body.travelDate.trim() : '';
  const travellersRaw = body.travellers === undefined ? 1 : Number(body.travellers);
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    return NextResponse.json(
      { ok: false, error: 'Please provide a valid full name (2–120 characters).' },
      { status: 400 }
    );
  }

  if (type === 'enquiry') {
    if (!isValidPhoneNumber(phone)) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a valid 10–15 digit phone number.' },
        { status: 400 }
      );
    }

    if (destination.length < 2 || destination.length > 160) {
      return NextResponse.json(
        { ok: false, error: 'Please provide a preferred destination or service.' },
        { status: 400 }
      );
    }

    if (!travelDate || !isValidIsoDate(travelDate)) {
      return NextResponse.json(
        { ok: false, error: 'Please select a valid travel date.' },
        { status: 400 }
      );
    }

    const minAllowedDate = getBusinessTodayDateString();
    if (travelDate < minAllowedDate) {
      return NextResponse.json(
        { ok: false, error: 'Travel date cannot be in the past.' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(travellersRaw) || travellersRaw < 1 || travellersRaw > 50) {
      return NextResponse.json(
        { ok: false, error: 'Number of travellers must be a whole number between 1 and 50.' },
        { status: 400 }
      );
    }
  } else {
    if (destination.length > 160) {
      return NextResponse.json(
        { ok: false, error: 'Destination is too long (maximum 160 characters).' },
        { status: 400 }
      );
    }
    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: 'Please share at least 10 characters about your travel experience.' },
        { status: 400 }
      );
    }
  }

  if (message.length > 2000) {
    return NextResponse.json(
      { ok: false, error: 'Message is too long (maximum 2000 characters).' },
      { status: 400 }
    );
  }

  const now = Date.now();
  cleanupExpiredMaps(now);

  const clientIp = getClientIp(req);
  const recentIpHits = (ipRequests.get(clientIp) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recentIpHits.length >= RATE_LIMIT_MAX) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many requests from your connection. Please wait a minute and try again.',
      },
      { status: 429 }
    );
  }

  const normalizedPhoneDigits = phone.replace(/[^\d]/g, '');
  const fingerprint = [
    type,
    fullName.toLowerCase(),
    normalizedPhoneDigits,
    destination.toLowerCase(),
    travelDate,
    String(type === 'enquiry' ? travellersRaw : 1),
    message.toLowerCase(),
  ].join('|');

  const lastSubmittedAt = recentFingerprints.get(fingerprint);
  if (lastSubmittedAt && now - lastSubmittedAt < DUPLICATE_WINDOW_MS) {
    return NextResponse.json(
      {
        ok: false,
        code: 'DUPLICATE_SUBMISSION',
        error: 'This exact request was already received moments ago.',
      },
      { status: 409 }
    );
  }

  const appsScriptUrl = (process.env.GOOGLE_APPS_SCRIPT_URL || '').trim();
  if (!appsScriptUrl) {
    return NextResponse.json(
      {
        ok: false,
        code: 'DISPATCH_NOT_CONFIGURED',
        error:
          'Online form dispatch is not connected yet. Please reach our New Delhi desk directly via WhatsApp, phone, or our Janakpuri office.',
      },
      { status: 503 }
    );
  }

  if (!isSafeWebhookUrl(appsScriptUrl)) {
    console.error('Enquiry API configuration error: invalid GOOGLE_APPS_SCRIPT_URL.');
    return NextResponse.json(
      {
        ok: false,
        code: 'DISPATCH_NOT_CONFIGURED',
        error:
          'Online form dispatch is temporarily unavailable. Please reach our New Delhi desk directly.',
      },
      { status: 503 }
    );
  }

  const submissionRecord = {
    type,
    fullName: sanitizeSpreadsheetCell(fullName),
    phone: type === 'enquiry' ? sanitizeSpreadsheetCell(phone) : '',
    destination: sanitizeSpreadsheetCell(destination || 'Recent Journey'),
    travelDate: type === 'enquiry' ? travelDate : '',
    travellers: type === 'enquiry' ? travellersRaw : 1,
    message: sanitizeSpreadsheetCell(message),
    submittedAt: new Date().toISOString(),
    source: 'Malkeet Tour & Travel Website',
  };

  recentIpHits.push(now);
  ipRequests.set(clientIp, recentIpHits);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  try {
    const scriptRes = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(submissionRecord),
      signal: controller.signal,
    });

    if (!scriptRes.ok) {
      throw new Error(`Google Apps Script returned status ${scriptRes.status}`);
    }

    const contentType = scriptRes.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const scriptJson = (await scriptRes.json()) as { ok?: boolean; error?: string };
      if (scriptJson && scriptJson.ok === false) {
        throw new Error(scriptJson.error || 'Google Apps Script reported a failure');
      }
    }

    recentFingerprints.set(fingerprint, now);

    return NextResponse.json(
      {
        ok: true,
        sheetsSynced: true,
        message:
          type === 'feedback'
            ? 'Thank you for sharing your travel experience with Malkeet Tour & Travel.'
            : 'Thank you! Your travel enquiry has been received.',
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Enquiry API dispatch error:', err);
    return NextResponse.json(
      {
        ok: false,
        error:
          'We could not deliver your request to the booking desk right now. Please try again or contact us directly.',
      },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
