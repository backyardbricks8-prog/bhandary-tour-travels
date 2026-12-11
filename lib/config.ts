export const BUSINESS_INFO = {
  name: 'Malkeet Tour & Travel',
  brandUpper: 'MALKEET TOUR & TRAVEL',
  subtitle: 'Chauffeur & Travel Specialists',
  announcement: 'Chauffeur Taxi Services · Outstation Tours · Holiday Planning',
  category: 'Travel Agency & Chauffeur Service',
  address: 'MINI MARKET, B1 Market, Pocket B1, Super Bazar, Janakpuri, Delhi, 110058',
  shortLocation: 'New Delhi, India',
  closingTime: '11 PM',
  rating: '5.0',
  reviewCount: 2,
  coordinates: {
    lat: 28.6289,
    lng: 77.0815,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=MINI+MARKET+B1+Market+Pocket+B1+Super+Bazar+Janakpuri+Delhi+110058',
} as const;

export function getPublicContactConfig() {
  const phone = (process.env.NEXT_PUBLIC_BUSINESS_PHONE || '').trim();
  const whatsapp = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '').trim();
  const email = (process.env.NEXT_PUBLIC_BUSINESS_EMAIL || '').trim();
  const instagram = (process.env.NEXT_PUBLIC_INSTAGRAM_URL || '').trim();

  const whatsappDigits = whatsapp.replace(/[^\d]/g, '');

  return {
    phone: phone || null,
    phoneHref: phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : null,
    whatsapp: whatsapp || null,
    whatsappDigits: whatsappDigits || null,
    email: email || null,
    emailHref: email ? `mailto:${email}` : null,
    instagramUrl: instagram || null,
  };
}

export function buildWhatsAppUrl(whatsappDigits: string | null, message: string): string | null {
  if (!whatsappDigits) return null;
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getSiteUrl(): string {
  const raw = (process.env.APP_URL || '').trim();
  if (!raw || raw === 'MY_APP_URL') {
    return 'http://localhost:3000';
  }
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return 'http://localhost:3000';
    }
    return parsed.origin;
  } catch {
    return 'http://localhost:3000';
  }
}

export function getLocalTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getBusinessTodayDateString(): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const year = parts.find((p) => p.type === 'year')?.value;
    const month = parts.find((p) => p.type === 'month')?.value;
    const day = parts.find((p) => p.type === 'day')?.value;
    if (year && month && day) {
      return `${year}-${month}-${day}`;
    }
  } catch {
    // Fallback to UTC date if Intl timezone data is unavailable
  }
  return new Date().toISOString().split('T')[0];
}

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || !/^[\d\s+\-().]+$/.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/[^\d]/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

