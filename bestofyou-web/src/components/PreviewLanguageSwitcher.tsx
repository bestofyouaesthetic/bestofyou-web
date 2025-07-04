'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Lang } from '@/types/translations';
import { Suspense, useEffect } from 'react';

interface PreviewLanguageSwitcherProps {
  currentLang: Lang;
}

// Inner component that uses searchParams
function LanguageSwitcherContent({ currentLang }: PreviewLanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // This ensures scroll restoration works properly with fixed positioning
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  const handleLangChange = (lang: Lang) => {
    const segments = pathname.split('/');
    segments[1] = lang; // Replace the language segment
    const newPath = segments.join('/');
    router.push(newPath, { scroll: false });
  };

  const languageNames = {
    en: 'English',
    de: 'Deutsch',
    ar: 'العربية',
  } as const;

  const flagEmojis = {
    en: '🇬🇧',
    de: '🇩🇪',
    ar: '🇸🇦',
  } as const;

  return (
    <div
      className="fixed top-6 right-6 z-[100]"
      style={{
        contain: 'layout',
        pointerEvents: 'auto',
      }}
    >
      <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-lg p-1">
        {['de', 'ar', 'en'].map(lang => (
          <button
            key={lang}
            type="button"
            id={`lang-${lang}`}
            name={`preview-language-${lang}`}
            aria-label={`Switch to ${languageNames[lang as keyof typeof languageNames]} language`}
            onClick={e => {
              e.stopPropagation();
              handleLangChange(lang as Lang);
            }}
            className={`flex items-center justify-center w-12 h-12 transition-colors ${
              currentLang === lang ? 'bg-gold-100 text-gold-700' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <span className="text-2xl" style={{ pointerEvents: 'none' }}>
              {flagEmojis[lang as keyof typeof flagEmojis]}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  return (
    <Suspense
      fallback={
        <div className="fixed top-4 right-4 z-50" style={{ contain: 'layout' }}>
          <div className="flex items-center space-x-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-lg border border-gray-100">
            {['de', 'ar', 'en'].map(lang => (
              <button
                key={lang}
                className="w-9 h-9 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center"
                disabled
              >
                <span className="text-base">
                  {lang === 'de' ? '🇩🇪' : lang === 'ar' ? '🇸🇦' : '🇬🇧'}
                </span>
              </button>
            ))}
          </div>
        </div>
      }
    >
      <LanguageSwitcherContent currentLang={currentLang} />
    </Suspense>
  );
}
