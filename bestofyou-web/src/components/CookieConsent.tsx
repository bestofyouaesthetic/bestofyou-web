'use client';

import { useState, useEffect, ReactNode } from 'react';
import { Lang } from '@/types/translations';
import { t } from '@/types/translations';
import { homeTranslations } from '@/translations/home';

interface CookieConsentProps {
  children: ReactNode;
  lang: Lang;
}

// Constants
const CONSENT_EXPIRATION_DAYS = 180; // 6 months
const MS_PER_DAY = 86400000;

function isConsentExpired() {
  const ts = localStorage.getItem('cookie_consent_timestamp');
  if (!ts) return true;
  const now = Date.now();
  return now - Number(ts) > CONSENT_EXPIRATION_DAYS * MS_PER_DAY;
}

export default function CookieConsent({ children, lang }: CookieConsentProps) {
  const [consent, setConsent] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      const stored = localStorage.getItem('cookie_consent_google_maps');
      // Check expiration
      if (stored === 'true' && isConsentExpired()) {
        localStorage.removeItem('cookie_consent_google_maps');
        localStorage.removeItem('cookie_banner_accepted');
        localStorage.removeItem('cookie_consent_timestamp');
        setConsent(false);
        window.dispatchEvent(new Event('cookieConsentChanged'));
        return;
      }
      setConsent(stored === 'true');
    };
    checkConsent();
    const handler = () => checkConsent();
    window.addEventListener('cookieConsentChanged', handler);
    return () => {
      window.removeEventListener('cookieConsentChanged', handler);
    };
  }, []);

  const handleConsent = () => {
    localStorage.setItem('cookie_consent_google_maps', 'true');
    localStorage.setItem('cookie_banner_accepted', 'true');
    localStorage.setItem('cookie_consent_timestamp', String(Date.now()));
    window.dispatchEvent(new Event('cookieConsentChanged'));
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

// Add translations for the new cookie banner
const cookieBannerText: Record<Lang, string> = {
  de: 'Wir verwenden optionale Cookies nur für Google Maps. Sie können diese Cookies akzeptieren, um die Karte anzuzeigen, oder später entscheiden.',
  en: 'We only use optional cookies for Google Maps. You can accept these cookies to display the map, or decide later.',
  ar: 'نستخدم فقط ملفات تعريف الارتباط الاختيارية لخرائط Google. يمكنك قبول هذه الملفات لعرض الخريطة أو اتخاذ القرار لاحقًا.',
};
const acceptText: Record<Lang, string> = {
  de: 'Akzeptieren',
  en: 'Accept',
  ar: 'موافقة',
};
const notNowText: Record<Lang, string> = {
  de: 'Jetzt nicht',
  en: 'Not now',
  ar: 'ليس الآن',
};

// CookieBanner: site-wide cookie consent banner
export function CookieBanner({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkBanner = () => {
      const stored = localStorage.getItem('cookie_banner_accepted');
      setVisible(stored !== 'true');
    };
    checkBanner();
    const handler = () => checkBanner();
    window.addEventListener('cookieConsentChanged', handler);
    return () => {
      window.removeEventListener('cookieConsentChanged', handler);
    };
  }, []);

  // Add bottom padding to body when banner is visible
  useEffect(() => {
    if (visible) {
      document.body.style.paddingBottom = '80px'; // Adjust to match banner height
    } else {
      document.body.style.paddingBottom = '';
    }
    return () => {
      document.body.style.paddingBottom = '';
    };
  }, [visible]);

  const handleAccept = () => {
    localStorage.setItem('cookie_banner_accepted', 'true');
    localStorage.setItem('cookie_consent_google_maps', 'true');
    localStorage.setItem('cookie_consent_timestamp', String(Date.now()));
    setVisible(false);
    window.dispatchEvent(new Event('cookieConsentChanged'));
  };
  const handleNotNow = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full z-50">
      <div className="bg-white border-t border-gray-200 shadow-lg w-full">
        <div className="max-w-xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
          <span className="text-sm text-gray-800 flex-1 text-center sm:text-left">
            {cookieBannerText[lang]}
          </span>
          <div className="flex gap-2">
            <button
              className="bg-brand-best text-white px-4 py-2 rounded shadow hover:bg-brand-best-dark transition text-sm"
              onClick={handleAccept}
            >
              {acceptText[lang]}
            </button>
            <button
              className="bg-gray-100 text-gray-700 px-4 py-2 rounded shadow hover:bg-gray-200 transition text-sm border border-gray-300"
              onClick={handleNotNow}
            >
              {notNowText[lang]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
