'use client';

import { useState } from 'react';
// import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import Menu from './Menu';
import MobileMenu from './menu/MobileMenu';
import Logo from './Logo';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      className={`w-full fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        lang === 'ar'
          ? 'bg-gradient-to-r from-[#C7B78B] via-[#7A4D32] to-[#E8DCC0] md:from-[#7A4D32] md:via-[#C7B78B] md:to-[#7A4D32]'
          : 'bg-gradient-to-r from-[#C7B78B] via-[#7A4D32] to-[#E8DCC0] md:from-[#7A4D32] md:via-[#C7B78B] md:to-[#E8DCC0]'
      }`}
      dir="ltr"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Desktop Header */}
        <div className="hidden md:block py-3">
          {/* Top row: Logo and Language Switcher */}
          <div className="flex justify-between items-center my-6">
            {/* Logo */}
            <Logo lang={lang} align="left" />
            {/* Language Switcher */}
            {/* <PreviewLanguageSwitcher currentLang={lang} /> */}
          </div>
          {/* Bottom row: Menu */}
          <div className={`flex ${lang === 'ar' ? 'justify-end' : 'justify-start'} items-center`}>
            <Menu lang={lang} />
          </div>
        </div>
        {/* Mobile Header */}
        <div className="flex md:hidden justify-between items-center relative h-20">
          {/* Menu Button (left) */}
          <div className="flex justify-start items-center z-10">
            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 focus:outline-none"
              onClick={toggleMobileMenu}
              aria-label="Open menu"
            >
              <svg
                className="h-5 w-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
          {/* Logo (center) - absolutely positioned */}
          <div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
            style={{ left: 'calc(50% - 10px)' }}
          >
            <Logo lang={lang} align="center" />
          </div>
          {/* Language Switcher (right) */}
          <div className="flex justify-end items-center z-10">
            {/* <PreviewLanguageSwitcher currentLang={lang} /> */}
          </div>
        </div>
      </div>

      {/* Mobile Menu - positioned outside header */}
      <MobileMenu open={mobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />
    </header>
  );
}
