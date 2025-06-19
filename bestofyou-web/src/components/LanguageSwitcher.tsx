'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Lang, getAvailableLanguages, languages } from '@/types/translations';

interface LanguageSwitcherProps {
  currentLang: Lang;
}

export default function LanguageSwitcher({ currentLang }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const availableLanguages = getAvailableLanguages();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value as Lang;
    const segments = pathname.split('/');
    segments[1] = newLang; // Replace the language segment
    const newPath = segments.join('/');
    router.push(newPath);
  };

  return (
    <div className="relative">
      <select
        value={currentLang}
        onChange={handleLangChange}
        className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-1.5 text-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
        aria-label="Change language"
      >
        {availableLanguages.map(lang => (
          <option key={lang} value={lang}>
            {`${languages[lang].flag} ${languages[lang].nativeName} (${lang.toUpperCase()})`}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
        <svg
          className="fill-current h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
        >
          <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
        </svg>
      </div>
    </div>
  );
}
