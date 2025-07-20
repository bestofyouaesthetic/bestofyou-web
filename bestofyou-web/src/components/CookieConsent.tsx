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
  de: 'Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern und zu verstehen, wie Sie unsere Website nutzen.',
  en: 'We use cookies to improve your experience on our website and to understand how you use our website.',
  ar: 'نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا وفهم كيفية استخدامك لموقعنا.',
};

const servicesText: Record<Lang, string> = {
  de: 'Dienste',
  en: 'Services',
  ar: 'الخدمات',
};

const analyticsText: Record<Lang, string> = {
  de: 'Google Analytics - Hilft uns zu verstehen, wie Besucher unsere Website nutzen',
  en: 'Google Analytics - Helps us understand how visitors use our website',
  ar: 'Google Analytics - يساعدنا في فهم كيفية استخدام الزوار لموقعنا',
};

const mapsText: Record<Lang, string> = {
  de: 'Google Maps - Zeigt eine interaktive Karte mit unserem Standort',
  en: 'Google Maps - Shows an interactive map with our location',
  ar: 'خرائط Google - تعرض خريطة تفاعلية مع موقعنا',
};

const saveText: Record<Lang, string> = {
  de: 'Auswahl speichern',
  en: 'Save selection',
  ar: 'حفظ الاختيار',
};

const acceptAllText: Record<Lang, string> = {
  de: 'Alle akzeptieren',
  en: 'Accept all',
  ar: 'قبول الكل',
};

// CookieBanner: site-wide cookie consent banner
export function CookieBanner({ lang }: { lang: Lang }) {
  const [visible, setVisible] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);
  const [mapsConsent, setMapsConsent] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    const checkBanner = () => {
      const stored = localStorage.getItem('cookie_banner_accepted');
      const hasMadeDecision = localStorage.getItem('cookie_consent_timestamp');
      const showSettings = localStorage.getItem('show_cookie_settings') === 'true';

      if (showSettings) {
        // Settings mode - show dialog regardless of consent status
        setVisible(true);
        localStorage.removeItem('show_cookie_settings'); // Clear the flag
      } else {
        // Normal banner mode - only show if user hasn't made any decision yet
        setVisible(stored !== 'true' && !hasMadeDecision);
      }

      // Load existing consent states
      setAnalyticsConsent(localStorage.getItem('cookie_consent_analytics') === 'true');
      setMapsConsent(localStorage.getItem('cookie_consent_google_maps') === 'true');
    };
    checkBanner();
    const handler = () => checkBanner();
    window.addEventListener('cookieConsentChanged', handler);
    return () => {
      window.removeEventListener('cookieConsentChanged', handler);
    };
  }, []);

  // Add backdrop blur and prevent scrolling when dialog is visible
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [visible]);

  const handleSave = () => {
    // Save individual consent states
    if (analyticsConsent) {
      localStorage.setItem('cookie_consent_analytics', 'true');
    } else {
      localStorage.removeItem('cookie_consent_analytics');
    }

    if (mapsConsent) {
      localStorage.setItem('cookie_consent_google_maps', 'true');
    } else {
      localStorage.removeItem('cookie_consent_google_maps');
    }

    // Set main consent flag if any service is accepted
    if (analyticsConsent || mapsConsent) {
      localStorage.setItem('cookie_banner_accepted', 'true');
    } else {
      localStorage.removeItem('cookie_banner_accepted');
    }

    // Always set timestamp when user makes a decision
    localStorage.setItem('cookie_consent_timestamp', String(Date.now()));

    setVisible(false);
    // Don't dispatch the event immediately to avoid overriding setVisible(false)
    setTimeout(() => {
      window.dispatchEvent(new Event('cookieConsentChanged'));
    }, 0);
  };

  const handleAcceptAllAndSave = () => {
    // Set all consents to true
    localStorage.setItem('cookie_consent_analytics', 'true');
    localStorage.setItem('cookie_consent_google_maps', 'true');
    localStorage.setItem('cookie_banner_accepted', 'true');
    localStorage.setItem('cookie_consent_timestamp', String(Date.now()));

    setVisible(false);
    // Don't dispatch the event immediately to avoid overriding setVisible(false)
    setTimeout(() => {
      window.dispatchEvent(new Event('cookieConsentChanged'));
    }, 0);
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop with blur effect */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 cookie-dialog-backdrop" />

      {/* Centered dialog */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 cookie-dialog-content">
          {/* Dialog header */}
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              {lang === 'de'
                ? 'Cookie-Einstellungen'
                : lang === 'en'
                  ? 'Cookie Settings'
                  : 'إعدادات ملفات تعريف الارتباط'}
            </h3>
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600 transition-colors"
              onClick={() => setVisible(false)}
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Dialog content */}
          <div className="px-6 py-4">
            {/* Primary button - Accept all */}
            <button
              className="w-full bg-brand-best text-white px-4 py-2.5 rounded-md shadow-sm hover:bg-brand-best-dark transition-colors text-sm font-medium mb-4"
              onClick={handleAcceptAllAndSave}
            >
              {acceptAllText[lang]}
            </button>

            {/* Explanatory text */}
            <p className="text-sm text-gray-700 mb-4 leading-relaxed">{cookieBannerText[lang]}</p>

            {/* Services accordion */}
            <div className="border border-gray-200 rounded-md mb-4">
              <button
                type="button"
                className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                onClick={() => setShowDetails(!showDetails)}
              >
                <span className="text-sm font-medium text-gray-900">{servicesText[lang]}</span>
                <svg
                  className={`w-4 h-4 text-gray-500 transition-transform ${showDetails ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Accordion content */}
              {showDetails && (
                <div className="border-t border-gray-200 px-4 py-4 bg-gray-50">
                  {/* Service options */}
                  <div className="space-y-4 mb-4">
                    {/* Analytics option */}
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="analytics-consent"
                        checked={analyticsConsent}
                        onChange={e => setAnalyticsConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 text-brand-best border-gray-300 rounded focus:ring-brand-best focus:ring-2"
                      />
                      <div className="flex-1">
                        <label
                          htmlFor="analytics-consent"
                          className="text-sm font-medium text-gray-900 cursor-pointer"
                        >
                          Google Analytics
                        </label>
                        <p className="text-xs text-gray-600 mt-1">{analyticsText[lang]}</p>
                      </div>
                    </div>

                    {/* Maps option */}
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        id="maps-consent"
                        checked={mapsConsent}
                        onChange={e => setMapsConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 text-brand-best border-gray-300 rounded focus:ring-brand-best focus:ring-2"
                      />
                      <div className="flex-1">
                        <label
                          htmlFor="maps-consent"
                          className="text-sm font-medium text-gray-900 cursor-pointer"
                        >
                          Google Maps
                        </label>
                        <p className="text-xs text-gray-600 mt-1">{mapsText[lang]}</p>
                      </div>
                    </div>
                  </div>

                  {/* Save button for detailed selection */}
                  <button
                    className="w-full bg-gray-100 text-gray-700 px-4 py-2.5 rounded-md shadow-sm hover:bg-gray-200 transition-colors text-sm font-medium border border-gray-300"
                    onClick={handleSave}
                  >
                    {saveText[lang]}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
