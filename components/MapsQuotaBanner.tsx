'use client';

import { useEffect, useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

declare global {
  interface Window {
    gm_authFailure?: () => void;
    __gmpQuotaTapInstalled?: boolean;
  }
}

export function MapsQuotaBanner() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setQuotaExceeded(true);
    };

    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);

    window.gm_authFailure = () => {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    };

    if (!window.__gmpQuotaTapInstalled) {
      window.__gmpQuotaTapInstalled = true;
      const origError = console.error;
      console.error = (...args: unknown[]) => {
        origError.apply(console, args);
        const msg = args
          .map((a) => (a instanceof Error ? `${a.name} ${a.message}` : String(a)))
          .join(' ');
        if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      };
    }

    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  if (!quotaExceeded || dismissed) {
    return null;
  }

  return (
    <div
      role="status"
      className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs md:text-sm sticky top-0 z-50 shadow-sm flex items-center justify-center gap-3"
    >
      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
      <span>
        Google Maps Platform quota reached. If you are the app owner, visit{' '}
        <a
          href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-semibold text-amber-950 hover:text-amber-800"
        >
          maps developer site
        </a>{' '}
        for instructions to update your account.
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss map notice"
        className="p-1 text-amber-800 hover:text-amber-950 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
