'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import { headerTranslations } from '@/translations/header';
import { Lang, t } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
  className?: string;
}

export default function Header({ lang, className = '' }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isRTL = lang === 'ar';

  // Close mobile menu when route changes
  useEffect(() => {
    const handleRouteChange = () => setIsOpen(false);
    window.addEventListener('routeChangeComplete', handleRouteChange);
    return () => window.removeEventListener('routeChangeComplete', handleRouteChange);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { href: `/${lang}`, key: 'home' },
    { href: `/${lang}/services`, key: 'services' },
    { href: `/${lang}/about`, key: 'about' },
    { href: `/${lang}/contact`, key: 'contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 bg-white shadow-md z-50 ${className} ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link
            href={`/${lang}`}
            className="text-xl font-bold text-rose-600"
            onClick={() => setIsOpen(false)}
          >
            BestOfYou Ästhetik
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-gray-700 hover:text-rose-600 focus:outline-none"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {!isOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
          {navLinks.map(link => (
            <Link
              key={link.key}
              href={link.href}
              className="text-gray-700 hover:text-rose-600 transition-colors duration-200"
            >
              {t(link.key, lang, headerTranslations)}
            </Link>
          ))}
          <LanguageSwitcher currentLang={lang} />
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`mobile-menu ${isOpen ? 'open' : ''} ${isRTL ? 'rtl' : ''} md:hidden`}
        style={{ top: '4rem', height: 'calc(100vh - 4rem)' }}
      >
        <div className="h-full flex flex-col">
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {navLinks.map(link => (
                <Link
                  key={link.key}
                  href={link.href}
                  className="block text-gray-700 hover:text-rose-600 py-3 px-4 rounded transition-colors duration-200 text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {t(link.key, lang, headerTranslations)}
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-gray-100 bg-gray-50 p-4">
            <div className="max-w-md mx-auto language-select-wrapper">
              <LanguageSwitcher currentLang={lang} isMobile />
            </div>
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </header>
  );
}
