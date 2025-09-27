'use client';

import { useState, useEffect } from 'react';

interface JobAnnouncementBannerProps {
  lang: string;
}

export default function JobAnnouncementBanner({ lang }: JobAnnouncementBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  // Reset banner to show on every page load
  useEffect(() => {
    localStorage.setItem('job-banner-closed', 'false');
    setIsVisible(true);
  }, []);

  const translations = {
    de: {
      title: 'Stellenausschreibung',
      subtitle: 'Mini-Job: Empfang & Organisation (w/m/d) - Ab Oktober',
      cta: 'Jetzt bewerben',
    },
    en: {
      title: 'Job Opening',
      subtitle: 'Mini-Job: Reception & Organization (m/f/d) - Starting October',
      cta: 'Apply Now',
    },
    ar: {
      title: 'فرصة عمل',
      subtitle: 'وظيفة صغيرة: الاستقبال والتنظيم (ذكور/إناث/أخرى) - بداية من أكتوبر',
      cta: 'تقدم الآن',
    },
  };

  const t = translations[lang as keyof typeof translations] || translations.de;

  return (
    <div
      className={`bg-gray-50 border-b border-gray-200 py-2 transition-all duration-300 ${
        !isVisible ? 'hidden' : 'block'
      }`}
    >
      <div className="container-content">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center space-x-2 flex-1 min-w-0">
            <span className="text-sm flex-shrink-0">🎯</span>
            <div className="min-w-0 flex-1">
              <div className="font-medium text-xs text-gray-800">{t.title}</div>
              <div className="text-xs text-gray-600 truncate">{t.subtitle}</div>
            </div>
          </div>
          <div className="flex items-center space-x-2 flex-shrink-0 pl-4">
            <button
              onClick={() => {
                // Navigate to homepage with job section
                window.location.href = `/${lang}#job-announcement`;
              }}
              className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-xs font-medium hover:bg-gray-300 transition-colors whitespace-nowrap"
            >
              {t.cta}
            </button>
            <button
              onClick={() => {
                setIsVisible(false);
                localStorage.setItem('job-banner-closed', 'true');
              }}
              className="text-gray-400 hover:text-gray-600 transition-colors p-1"
              aria-label="Close banner"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
