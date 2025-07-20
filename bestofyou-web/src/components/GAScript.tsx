'use client';
import { useEffect } from 'react';

const GA_MEASUREMENT_ID = 'G-926TENF08W';

export default function GAScript() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem('cookie_consent_analytics') !== 'true') return;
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
      gtag('config', '${GA_MEASUREMENT_ID}');
    `;
    document.head.appendChild(inlineScript);
  }, []);

  return null;
}
