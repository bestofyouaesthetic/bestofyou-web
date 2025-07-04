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
    <div className="fixed top-4 right-4 z-[100] flex items-center space-x-1">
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
          className={`text-2xl transition-opacity hover:opacity-100 ${
            currentLang === lang ? 'opacity-100' : 'opacity-60'
          }`}
        >
          {flagEmojis[lang as keyof typeof flagEmojis]}
        </button>
      ))}
    </div>
  );
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  return (
    <Suspense
      fallback={
        <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
          {['de', 'ar', 'en'].map(lang => (
            <span key={lang} className="text-2xl opacity-60">
              {lang === 'de' ? '🇩🇪' : lang === 'ar' ? '🇸🇦' : '🇬🇧'}
            </span>
          ))}
        </div>
      }
    >
      <LanguageSwitcherContent currentLang={currentLang} />
    </Suspense>
  );
}
