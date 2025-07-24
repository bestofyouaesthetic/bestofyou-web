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
        className="flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-[#f9f6f0]/80 backdrop-blur-sm hover:bg-[#f9f6f0] text-[#7A4D32]/70 border border-[#f9f6f0]/60 focus:outline-none focus:ring-2 focus:ring-[#f9f6f0]/40 transition-all duration-200"
        onClick={() => setOpen(v => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="mr-1">{langShort[currentLang]}</span>
        <svg
          className="w-4 h-4 ml-1 text-[#7A4D32]/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <ul className="absolute right-0 top-full min-w-full w-auto bg-[#f9f6f0]/90 backdrop-blur-sm rounded-lg z-50 py-1 animate-fade-in shadow-lg border border-[#f9f6f0]/60">
          {getAvailableLanguages().map(lang => (
            <li key={lang}>
              <button
                type="button"
                onClick={() => handleLangChange(lang)}
                className={`w-full px-3 py-2 text-sm rounded-md text-left font-medium transition-all duration-200 ${
                  lang === currentLang
                    ? 'bg-[#f9f6f0] text-[#7A4D32]/80 font-semibold'
                    : 'text-[#7A4D32]/60 hover:bg-[#f9f6f0]/70 hover:text-[#7A4D32]/80'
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
