'use client';
import { useEffect, useState } from 'react';

interface CookieSettingsButtonProps {
  label?: string;
  mode?: 'revoke' | 'settings';
}

function CookieSettingsButton({
  label = 'Cookies Einstellung',
  mode = 'settings',
}: CookieSettingsButtonProps) {
  const handleClick = () => {
    if (mode === 'revoke') {
      // Revoke consent
      localStorage.removeItem('cookie_banner_accepted');
      localStorage.removeItem('cookie_consent_google_maps');
      localStorage.removeItem('cookie_consent_timestamp');
      window.dispatchEvent(new Event('cookieConsentChanged'));
    } else {
      // Open settings dialog by triggering the banner to show again
      localStorage.removeItem('cookie_banner_accepted');
      window.dispatchEvent(new Event('cookieConsentChanged'));
    }
  };

  return (
    <button
      type="button"
      className="hover:underline text-white bg-transparent border-0 p-0 cursor-pointer"
      onClick={handleClick}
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
