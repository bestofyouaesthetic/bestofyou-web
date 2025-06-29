'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Lang, getAvailableLanguages, languages } from '@/types/translations';

interface LanguageSwitcherProps {
  currentLang: Lang;
  isMobile?: boolean;
}

export default function LanguageSwitcher({ currentLang, isMobile = false }: LanguageSwitcherProps) {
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
    <>
      <select
        id={`language-selector-${isMobile ? 'mobile' : 'desktop'}`}
        name={`language-${isMobile ? 'mobile' : 'desktop'}`}
        value={currentLang}
        onChange={handleLangChange}
        className={`language-select ${isMobile ? 'mobile' : ''}`}
        aria-label="Change language"
      >
        {availableLanguages.map(lang => (
          <option key={lang} value={lang}>
            {`${languages[lang].flag} ${languages[lang].nativeName} (${lang.toUpperCase()})`}
          </option>
        ))}
      </select>
    </>
  );
}
