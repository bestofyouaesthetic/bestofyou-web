'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Lang } from '@/types/translations';
import { Suspense } from 'react';

interface PreviewLanguageSwitcherProps {
  currentLang: Lang;
}

// Inner component that uses searchParams
function LanguageSwitcherContent({ currentLang }: PreviewLanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleLangChange = (lang: Lang) => {
    const segments = pathname.split('/');
    segments[1] = lang; // Replace the language segment
    let newPath = segments.join('/');

    // Preserve the booking query parameter if it exists
    const bookingParam = searchParams?.get('booking');
    if (bookingParam) {
      newPath += `?booking=${bookingParam}`;
    }

    router.push(newPath);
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
      className="fixed top-0 left-0 right-0 z-50 py-3 shadow-sm"
      style={{ backgroundColor: '#F8F0E3' }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center space-x-6">
          {['de', 'ar', 'en'].map(lang => (
            <button
              key={lang}
              type="button"
              id={`lang-${lang}`}
              name={`preview-language-${lang}`}
              aria-label={`Switch to ${languageNames[lang as keyof typeof languageNames]} language`}
              onClick={() => handleLangChange(lang as Lang)}
              className={`flex items-center gap-2 px-3 py-1 rounded-md transition-colors ${
                currentLang === lang
                  ? 'bg-gold-100 text-gold-800'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{flagEmojis[lang as keyof typeof flagEmojis]}</span>
              <span className="text-sm font-medium whitespace-nowrap">
                {languageNames[lang as keyof typeof languageNames]}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  return (
    <Suspense
      fallback={
        <div
          className="fixed top-0 left-0 right-0 z-50 py-3 shadow-sm"
          style={{ backgroundColor: '#F8F0E3' }}
        >
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-center space-x-6">
              {['de', 'ar', 'en'].map(lang => (
                <button
                  key={lang}
                  className="px-3 py-1 rounded-md bg-gray-100 text-gray-400"
                  disabled
                >
                  {lang === 'de' ? 'Deutsch' : lang === 'ar' ? 'العربية' : 'English'}
                </button>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <LanguageSwitcherContent currentLang={currentLang} />
    </Suspense>
  );
}
