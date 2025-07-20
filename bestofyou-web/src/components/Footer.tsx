'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  // Try to extract the language from the current path, fallback to 'de'
  const langMatch = pathname.match(/^\/(\w{2})/);
  const lang = langMatch ? langMatch[1] : 'de';

  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    // Check if user has given any consent
    const checkConsent = () => {
      const klaroConsent = localStorage.getItem('klaro');
      if (!klaroConsent) return false;
      try {
        // Decode URL-encoded string first
        const decodedConsent = decodeURIComponent(klaroConsent);
        const consentData = JSON.parse(decodedConsent);
        const consent = consentData.googleAnalytics === true || consentData.googleMaps === true;
        return consent;
      } catch {
        return false;
      }
    };

    setHasConsent(checkConsent());

    // Listen for Klaro consent changes
    const handleConsentChange = () => {
      setHasConsent(checkConsent());
    };

    // Listen for storage events (when localStorage changes in other tabs)
    window.addEventListener('storage', handleConsentChange);

    // Listen for Klaro events if available
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (typeof window !== 'undefined' && (window as any).klaro && typeof (window as any).klaro.on === 'function') {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).klaro.on('consent.changed', handleConsentChange);
      }
    } catch (error) {
      console.warn('Could not add Klaro event listener:', error);
    }

    // Also listen for custom events that Klaro might trigger
    const handleCustomConsentChange = () => {
      console.log('Custom consent change event received');
      setTimeout(() => setHasConsent(checkConsent()), 100);
    };

    window.addEventListener('klaro-consent-changed', handleCustomConsentChange);
    document.addEventListener('klaro-consent-changed', handleCustomConsentChange);

    // Poll for changes as a fallback
    const pollInterval = setInterval(() => {
      const currentConsent = checkConsent();
      if (currentConsent !== hasConsent) {
        console.log('Consent changed via polling:', currentConsent);
        setHasConsent(currentConsent);
      }
    }, 1000);

    return () => {
      window.removeEventListener('storage', handleConsentChange);
      window.removeEventListener('klaro-consent-changed', handleCustomConsentChange);
      document.removeEventListener('klaro-consent-changed', handleCustomConsentChange);
      clearInterval(pollInterval);
      
      // Safely remove Klaro event listener
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (typeof window !== 'undefined' && (window as any).klaro && typeof (window as any).klaro.off === 'function') {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (window as any).klaro.off('consent.changed', handleConsentChange);
        }
      } catch (error) {
        console.warn('Could not remove Klaro event listener:', error);
      }
    };
  }, [hasConsent]);

  return (
    <footer className="bg-gradient-to-r from-[#7A4D32] via-[#683C27] to-[#C7B78B] text-sm font-light text-white border-t mt-16 py-12 min-h-[90px]">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-6 text-center md:text-left">
        <div>
          <p className="font-semibold">Best of You Aesthetics</p>
          <p>Am Michaelshof 4A 3.OG, 53177 Bonn</p>
        </div>
        <div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex flex-row items-center justify-center gap-4">
              <Link href={`/${lang}/impressum`} className="hover:underline">
                Impressum
              </Link>
              <Link href={`/${lang}/datenschutz`} className="hover:underline">
                Datenschutz
              </Link>
            </div>
            {hasConsent && (
              <button
                type="button"
                className="hover:underline text-white bg-transparent border-0 p-0 cursor-pointer"
                onClick={() => {
                  try {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    if (typeof window !== 'undefined' && (window as any).klaro && typeof (window as any).klaro.show === 'function') {
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      (window as any).klaro.show();
                    }
                  } catch (error) {
                    console.warn('Could not show Klaro dialog:', error);
                  }
                }}
              >
                Cookies widerrufen
              </button>
            )}
          </div>
        </div>
        <div>
          <p>© {new Date().getFullYear()} Best of You Aesthetics – Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
