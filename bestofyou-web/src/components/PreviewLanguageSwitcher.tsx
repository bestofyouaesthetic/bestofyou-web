'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Lang, getAvailableLanguages } from '@/types/translations';

const langShort: Record<Lang, string> = {
  de: 'DE',
  ar: 'AR',
  en: 'EN',
};

interface PreviewLanguageSwitcherProps {
  currentLang: Lang;
}

export default function PreviewLanguageSwitcher({ currentLang }: PreviewLanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLangChange = (lang: Lang) => {
    setOpen(false);
    if (!pathname) return;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('scrollY', window.scrollY.toString());
    }
    const segments = pathname.split('/');
    if (segments.length > 1) {
      segments[1] = lang;
    }
    const newPath = segments.join('/');
    router.push(newPath);
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        className="flex items-center px-3 py-1.5 rounded-md text-sm font-normal bg-gray-100 hover:bg-gray-200 text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-300 transition border border-gray-300"
        onClick={() => setOpen(v => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="mr-1">{langShort[currentLang]}</span>
        <svg
          className="w-4 h-4 ml-1 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <ul className="absolute right-0 top-full min-w-full w-auto bg-white rounded-b-md z-50 py-1 animate-fade-in shadow-lg border border-gray-300">
          {getAvailableLanguages().map(lang => (
            <li key={lang}>
              <button
                type="button"
                onClick={() => handleLangChange(lang)}
                className={`w-full px-3 py-2 text-sm rounded-md text-left font-normal transition-colors duration-150 ${
                  lang === currentLang
                    ? 'bg-gray-100 text-gray-900 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {langShort[lang]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
