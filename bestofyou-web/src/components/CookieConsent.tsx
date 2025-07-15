'use client';

import { useState, useEffect, ReactNode } from 'react';
import { Lang } from '@/types/translations';
import { t } from '@/types/translations';
import { homeTranslations } from '@/translations/home';

interface CookieConsentProps {
  children: ReactNode;
  lang: Lang;
}

export default function CookieConsent({ children, lang }: CookieConsentProps) {
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('cookie_consent_google_maps');
    setConsent(stored === 'true');
  }, []);

  const handleConsent = () => {
    localStorage.setItem('cookie_consent_google_maps', 'true');
    setConsent(true);
  };

  if (consent) return <>{children}</>;

  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-white/80 text-center p-8">
      <p className="mb-4">{t('cookieConsent_googleMaps_message', lang, homeTranslations)}</p>
      <button
        className="bg-brand-best text-white px-6 py-2 rounded shadow hover:bg-brand-best-dark transition"
        onClick={handleConsent}
      >
        {t('cookieConsent_googleMaps_button', lang, homeTranslations)}
      </button>
    </div>
  );
}
