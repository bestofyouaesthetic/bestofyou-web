'use client';

import { useState } from 'react';
// import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import Menu from './Menu';
import MobileMenu from './menu/MobileMenu';
import Logo from './Logo';
import CTAButton from './CTAButton';
import ContactBar from './ContactBar';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
  showCountdown?: boolean;
}

export default function Header({ lang, showCountdown = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="w-full sticky top-0 left-0 right-0 z-50" dir="ltr">
      {/* Contact Bar or Countdown */}
      <ContactBar showCountdown={showCountdown} />

      {/* Logo Row */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-1">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Logo />
            </div>

            {/* Desktop Top Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <a
                href={`/${lang}/preise`}
                className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
                style={{ fontFamily: '"Nunito Sans", sans-serif' }}
              >
                Preise
              </a>
              <a
                href={`/${lang}/kontakt`}
                className="text-gray-700 hover:text-[#C7B78B] font-light transition-colors"
                style={{ fontFamily: '"Nunito Sans", sans-serif' }}
              >
                Kontakt
              </a>
              <CTAButton
                href={`/${lang}/termin-buchen`}
                variant="secondary"
                className="flex items-center"
              >
                TERMIN BUCHEN
                <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
                  <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
                  <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
                </svg>
              </CTAButton>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                className="flex items-center justify-center w-14 h-14 focus:outline-none"
                onClick={toggleMobileMenu}
                aria-label="Open menu"
              >
                <svg
                  className="h-7 w-7 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h20M4 12h14M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="hidden lg:flex justify-end pt-0 pb-3 mb-2">
            <Menu lang={lang} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu open={mobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />

      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!mobileMenuOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
          <CTAButton
            href={`/${lang}/termin-buchen`}
            variant="secondary"
            fullWidth
            className="flex items-center justify-center shadow-lg !py-5 text-lg !rounded-none"
          >
            TERMIN BUCHEN
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
              <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
              <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
            </svg>
          </CTAButton>
        </div>
      )}
    </header>
  );
}
