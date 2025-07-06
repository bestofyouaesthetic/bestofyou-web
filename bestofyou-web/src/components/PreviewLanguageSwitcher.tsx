'use client';

import { useRouter, usePathname } from 'next/navigation';
import { Lang } from '@/types/translations';

interface PreviewLanguageSwitcherProps {
  currentLang: Lang;
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLangChange = (lang: Lang) => {
    if (!pathname) return;

    const segments = pathname.split('/');
    if (segments.length > 1) {
      segments[1] = lang;
    }
    const newPath = segments.join('/');
    router.push(newPath);
  };

  const languages = [
    { code: 'de', display: 'DE', flag: '🇩🇪' },
    { code: 'ar', display: 'AR', flag: '🇸🇦' },
    { code: 'en', display: 'EN', flag: '🇬🇧' },
  ] as const;

  return (
    <div className="flex items-center space-x-1">
      {languages.map(({ code, display, flag }) => (
        <button
          key={code}
          type="button"
          onClick={() => handleLangChange(code as Lang)}
          className={`
            px-3 py-1.5 rounded-md text-sm font-medium cursor-pointer
            transition-colors duration-200 flex items-center
            ${
              currentLang === code
                ? 'text-gray-900 bg-gray-100'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
            }`}
        >
          <span className="opacity-70 mr-1">{flag}</span> {display}
        </button>
      ))}
    </div>
  );
}
