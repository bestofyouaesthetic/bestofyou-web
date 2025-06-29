'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Lang } from '@/types/translations';

interface PreviewLanguageSwitcherProps {
  currentLang: Lang;
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  // Define the fixed order of languages: De, Ar, En
  const availableLanguages = ['de', 'ar', 'en'] as const;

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

  const handleLangChange = (lang: Lang) => {
    const segments = pathname.split('/');
    segments[1] = lang; // Replace the language segment
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-beige-50/95 backdrop-blur-sm py-3 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center space-x-6">
          {availableLanguages.map(lang => (
            <button
              key={lang}
              type="button"
              id={`lang-${lang}`}
              name={`preview-language-${lang}`}
              aria-label={`Switch to ${languageNames[lang as keyof typeof languageNames]} language`}
              onClick={() => handleLangChange(lang)}
              className={`flex items-center space-x-2 px-3 py-1 rounded-md transition-colors ${
                currentLang === lang
                  ? 'bg-gold-100 text-gold-800'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="text-lg">{flagEmojis[lang]}</span>
              <span className="text-sm font-medium whitespace-nowrap">{languageNames[lang]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
