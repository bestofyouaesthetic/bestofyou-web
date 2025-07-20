'use client';

import { useEffect } from 'react';
import { Lang } from '@/types/translations';

interface KlaroConsentProps {
  lang: Lang;
}

export default function KlaroConsent({ lang }: KlaroConsentProps) {
  useEffect(() => {
    // Clear any existing Klaro cache
    if (typeof window !== 'undefined') {
      localStorage.removeItem('klaro');
      sessionStorage.removeItem('klaro');
      console.log('Cleared Klaro cache');
    }

    // Set Klaro config before loading
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (window as any).klaroConfig = {
      version: 1,
      elementID: 'klaro',
      styling: {
        theme: ['top', 'wide'],
        additionalClass: 'custom-klaro',
      },
      noAutoLoad: false,
      htmlTexts: true,
      embedded: false,
      groupByPurpose: true,
      iframeReplacement: false,
      autoLoad: false,
      storageMethod: 'localStorage',
      cookieName: 'klaro',
      cookieExpiresAfterDays: 365,
      default: false,
      mustConsent: false,
      acceptAll: true,
      hideDeclineAll: false,
      hideLearnMore: false,
      noticeAsModal: false,
      disablePoweredBy: true,
      showDeclineAll: true,
      showLearnMore: true,
      powerPage: false,
      // Force show banner if no valid consent exists
      forceShow: true,

      // Handle consent changes
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      onConsentChanged: function (consent: any) {
        console.log('Klaro consent changed:', consent);

        // If all services are declined, clear the consent
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const hasAnyConsent = Object.values(consent).some((value: any) => value === true);
        if (!hasAnyConsent) {
          localStorage.removeItem('klaro');
          console.log('All consent revoked, localStorage cleared');
        }

        // Trigger custom event for Footer component
        const event = new CustomEvent('klaro-consent-changed', { detail: consent });
        window.dispatchEvent(event);
        document.dispatchEvent(event);
        console.log('Custom event dispatched');

        // Force hide backdrop after consent change
        setTimeout(() => {
          const klaroElement = document.getElementById('klaro');
          if (klaroElement) {
            const backdrop = klaroElement.querySelector('.we-modal-backdrop') as HTMLElement;
            if (backdrop) {
              backdrop.style.display = 'none';
              backdrop.style.opacity = '0';
              backdrop.style.visibility = 'hidden';
              backdrop.style.pointerEvents = 'none';
            }
            // Also hide the pseudo-element backdrop
            klaroElement.style.setProperty('--backdrop-display', 'none');
          }
        }, 100);
      },
      lang: lang === 'ar' ? 'en' : lang, // Klaro doesn't support Arabic, fallback to English
      // Custom text overrides
      text: {
        consentModal: {
          description:
            lang === 'de'
              ? 'Hier können Sie sehen und anpassen, welche Informationen wir über Sie sammeln. Informationen, die für die Grundfunktionen der Website erforderlich sind, werden immer gesetzt. Sie können Ihre Einwilligung jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.'
              : 'Here you can see and customize the information that we collect about you. Information required for the basic functions of the website is always set. You can change or withdraw your consent at any time using the "Cookies widerrufen" button in the footer of our website.',
        },
        notice: {
          description:
            lang === 'de'
              ? 'Hallo! Könnten wir bitte einige zusätzliche Dienste für Analyse & Notwendig aktivieren? Sie können Ihre Zustimmung später jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.'
              : 'Hello! Could we please activate some additional services for Analytics & Necessary? You can change or withdraw your consent at any time later using the "Cookies widerrufen" button in the footer of our website.',
        },
      },
      translations: {
        de: {
          consentModal: {
            description:
              'Hier können Sie sehen und anpassen, welche Informationen wir über Sie sammeln. Informationen, die für die Grundfunktionen der Website erforderlich sind, werden immer gesetzt. Sie können Ihre Einwilligung jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.',
          },
          notice: {
            description:
              'Hallo! Könnten wir bitte einige zusätzliche Dienste für Analyse & Notwendig aktivieren? Sie können Ihre Zustimmung später jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.',
          },
          purposes: {
            analytics: 'Analyse',
            marketing: 'Marketing',
            necessary: 'Notwendig',
          },
          googleAnalytics: {
            description: 'Google Analytics hilft uns, die Nutzung unserer Website zu verstehen.',
          },
          googleMaps: {
            description: 'Google Maps wird verwendet, um unseren Standort anzuzeigen.',
          },

        },
        en: {
          consentModal: {
            description:
              'Here you can see and customize the information that we collect about you. Information required for the basic functions of the website is always set. You can change or withdraw your consent at any time using the "Cookies widerrufen" button in the footer of our website.',
          },
          notice: {
            description:
              'Hello! Could we please activate some additional services for Analytics & Necessary? You can change or withdraw your consent at any time later using the "Cookies widerrufen" button in the footer of our website.',
          },
          purposes: {
            analytics: 'Analytics',
            marketing: 'Marketing',
            necessary: 'Necessary',
          },
          googleAnalytics: {
            description: 'Google Analytics helps us understand how our website is used.',
          },
          googleMaps: {
            description: 'Google Maps is used to display our location.',
          },

        },
      },
      services: [
        {
          name: 'googleAnalytics',
          title: 'Google Analytics',
          purposes: ['analytics'],
          cookies: [
            ['_ga', '/', 'bestofyou-aesthetic.de'],
            ['_ga', '/', 'bestofyou-aesthetics.de'],
            ['_gat', '/', 'bestofyou-aesthetic.de'],
            ['_gat', '/', 'bestofyou-aesthetics.de'],
            ['_gid', '/', 'bestofyou-aesthetic.de'],
            ['_gid', '/', 'bestofyou-aesthetics.de'],
          ],
          required: false,
          optOut: false,
          onlyOnce: true,
          callback: function (consent: boolean) {
            if (consent) {
              // Enable Google Analytics
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (window as any).gtag = function (...args: unknown[]) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (window as any).dataLayer.push(...args);
              };
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (window as any).dataLayer = (window as any).dataLayer || [];
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (window as any).gtag('js', new Date());
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              (window as any).gtag('config', 'G-926TENF08W');
            }
          },
        },
        {
          name: 'googleMaps',
          title: 'Google Maps',
          purposes: ['necessary'],
          cookies: [
            ['NID', '/', '.google.com'],
            ['1P_JAR', '/', '.google.com'],
          ],
          required: false,
          optOut: false,
          onlyOnce: true,
          callback: function (consent: boolean) {
            if (consent) {
              // Enable Google Maps
              const mapsContainer = document.getElementById('google-maps-container');
              if (mapsContainer) {
                const iframe = document.createElement('iframe');
                iframe.src =
                  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2727.964964234833!2d7.149874315601839!3d50.68376957951737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bee57a968dce6b:0xf4a67b0eb5c4d4a9!2sBest%20of%20You%20Aesthetics!5e0!3m2!1sde!2sde!4v1720790000000!5m2!1sde!2sde';
                iframe.width = '100%';
                iframe.height = '100%';
                iframe.style.border = '0';
                iframe.allowFullscreen = true;
                iframe.loading = 'lazy';
                iframe.referrerPolicy = 'no-referrer-when-downgrade';
                iframe.title = 'Best of You Aesthetics Standort Bonn';

                mapsContainer.innerHTML = '';
                mapsContainer.appendChild(iframe);
              }
            }
          },
        },
      ],
    };

    // Load Klaro CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/gh/KIProtect/klaro@latest/dist/klaro.min.css';
    document.head.appendChild(link);

    // Load Klaro JS
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/KIProtect/klaro@latest/dist/klaro.min.js';
    script.async = true;
    script.onload = () => {
      // Initialize Klaro
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if ((window as any).klaro) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        console.log('Klaro config:', (window as any).klaroConfig);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).klaro.render();
        console.log('Klaro rendered with custom translations');

        // Force update text after render - faster update
        const updateBannerText = () => {
          const noticeText = document.querySelector('#id-cookie-notice');
          if (noticeText) {
            const footerInfo =
              lang === 'de'
                ? ' Sie können Ihre Zustimmung später jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.'
                : ' You can change or withdraw your consent at any time later using the "Cookies widerrufen" button in the footer of our website.';

            const currentText = noticeText.innerHTML;
            if (!currentText.includes('Footer')) {
              noticeText.innerHTML = currentText + footerInfo;
              console.log('Manually updated banner text');
            }
          }
        };

        // Try multiple times with shorter delays
        updateBannerText();
        setTimeout(updateBannerText, 100);
        setTimeout(updateBannerText, 500);
        setTimeout(updateBannerText, 1000);

        // Continuous check for the first 3 seconds
        let attempts = 0;
        const maxAttempts = 30; // 30 attempts over 3 seconds
        const interval = setInterval(() => {
          attempts++;
          updateBannerText();
          if (attempts >= maxAttempts) {
            clearInterval(interval);
          }
        }, 100);



        // Listen for modal opening and update text
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const observer = new MutationObserver((mutations: any) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          mutations.forEach((mutation: any) => {
            if (mutation.type === 'childList') {
              const modalDescription = document.querySelector('.we-modal .we-modal-body p');
              if (modalDescription && !modalDescription.textContent?.includes('Footer')) {
                const footerInfo =
                  lang === 'de'
                    ? ' Sie können Ihre Einwilligung jederzeit über den "Cookies widerrufen" Button im Footer unserer Website ändern oder zurückziehen.'
                    : ' You can change or withdraw your consent at any time using the "Cookies widerrufen" button in the footer of our website.';

                modalDescription.textContent += footerInfo;
                console.log('Manually updated modal text');
              }
              

            }
          });
        });

        observer.observe(document.body, { childList: true, subtree: true });
        

        

      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup
      if (document.head.contains(link)) {
        document.head.removeChild(link);
      }
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [lang]);

  return null;
} 