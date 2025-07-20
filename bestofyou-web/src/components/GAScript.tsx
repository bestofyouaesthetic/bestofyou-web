'use client';
import { useEffect } from 'react';

const GA_MEASUREMENT_ID = 'G-926TENF08W';

export default function GAScript() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check Klaro consent for Google Analytics
    const checkKlaroConsent = () => {
      const klaroConsent = localStorage.getItem('klaro');
      if (!klaroConsent) return false;

      try {
        const consentData = JSON.parse(klaroConsent);
        return consentData.googleAnalytics === true;
      } catch {
        return false;
      }
    };

    if (!checkKlaroConsent()) return;
    if (document.getElementById('ga4-script')) return;

    // Inject gtag.js
    const script = document.createElement('script');
    script.id = 'ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(script);

    // Inject config
    const inlineScript = document.createElement('script');
    inlineScript.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_MEASUREMENT_ID}', {
        cookie_domain: 'auto',
        cookie_flags: 'SameSite=None;Secure',
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        anonymize_ip: true,
        page_title: document.title,
        page_location: window.location.href,
        custom_map: {
          'dimension1': 'domain'
        }
      });
      
      // Set custom dimension for domain tracking
      gtag('config', '${GA_MEASUREMENT_ID}', {
        'custom_map': {
          'dimension1': 'domain'
        }
      });
      
      // Track current domain
      gtag('event', 'page_view', {
        'custom_map': {
          'dimension1': 'domain'
        },
        'domain': window.location.hostname
      });
    `;
    document.head.appendChild(inlineScript);
  }, []);

  // Listen for Klaro consent changes
  useEffect(() => {
    const handleConsentChange = () => {
      const klaroConsent = localStorage.getItem('klaro');
      if (!klaroConsent) return;

      try {
        const consentData = JSON.parse(klaroConsent);
        if (consentData.googleAnalytics === true && !document.getElementById('ga4-script')) {
          // Reload the component to initialize GA
          window.location.reload();
        }
      } catch {
        // Ignore parsing errors
      }
    };

    window.addEventListener('klaro:consent', handleConsentChange);
    return () => {
      window.removeEventListener('klaro:consent', handleConsentChange);
    };
  }, []);

  return null;
}
