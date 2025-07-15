'use client';
import { useEffect, useState } from 'react';

interface CookieSettingsButtonProps {
  label?: string;
}

function CookieSettingsButton({ label = 'Einwilligung widerrufen' }: CookieSettingsButtonProps) {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      setHasConsent(localStorage.getItem('cookie_banner_accepted') === 'true');
    };
    checkConsent();
    window.addEventListener('cookieConsentChanged', checkConsent);
    return () => {
      window.removeEventListener('cookieConsentChanged', checkConsent);
    };
  }, []);

  if (!hasConsent) return null;

  return (
    <button
      type="button"
      className="hover:underline text-brand-best bg-transparent border-0 p-0 cursor-pointer"
      onClick={() => {
        localStorage.removeItem('cookie_banner_accepted');
        localStorage.removeItem('cookie_consent_google_maps');
        localStorage.removeItem('cookie_consent_timestamp');
        window.dispatchEvent(new Event('cookieConsentChanged'));
      }}
    >
      {label}
    </button>
  );
}

export default CookieSettingsButton;

export function CookieSettingsButtonWrapper() {
  const [hasConsent, setHasConsent] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      setHasConsent(localStorage.getItem('cookie_banner_accepted') === 'true');
    };
    checkConsent();
    window.addEventListener('cookieConsentChanged', checkConsent);
    return () => {
      window.removeEventListener('cookieConsentChanged', checkConsent);
    };
  }, []);

  if (!hasConsent) return null;

  return (
    <div className="flex items-center gap-2">
      <CookieSettingsButton />
      {' . '}
    </div>
  );
}
