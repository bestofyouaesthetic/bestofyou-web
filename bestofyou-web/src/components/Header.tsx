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
    <header className="w-full fixed top-0 left-0 right-0 z-50" dir="ltr">
      {/* Contact Bar */}
      <div className="bg-[#D3C392] py-2">
        <div className="max-w-7xl mx-auto px-6">
          <ul className="flex justify-end items-center m-0 space-x-6">
            <li>
              <a
                href="tel:+49123456789"
                className="flex items-center text-white hover:text-[#C7B78B] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                  <path d="M49.8,40.7l11.5,6.4c1.7,0.9,2.4,2.9,1.7,4.7c-3.1,9-12.9,13.7-21.9,10.6c-0.1,0-0.2-0.1-0.2-0.1C22.5,55.7,8,41.3,1.5,22.9C-1.7,13.9,2.9,4.1,11.8,0.8c0.1,0,0.2-0.1,0.2-0.1c1.8-0.7,3.8,0.1,4.7,1.7L23.1,14c1,1.8,0.8,4-0.6,5.5l-5.4,6.1c4,9.5,11.6,17.1,21.1,21.1l6.1-5.4C45.8,39.9,48,39.7,49.8,40.7L49.8,40.7z" />
                </svg>
                <span className="font-bold text-white ml-2">+49 123 456789</span>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/bestofyou_aesthetics"
                target="_blank"
                className="text-white hover:text-[#C7B78B] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                  <path d="M43.8,0.3H20.1C9.2,0.3,0.4,9.1,0.4,20v23.7c0,10.9,8.8,19.7,19.7,19.7h23.7c10.9,0,19.7-8.8,19.7-19.7V20C63.6,9.1,54.7,0.3,43.8,0.3z M57.6,43.7c0,7.6-6.2,13.8-13.8,13.8H20.1c-7.6,0-13.8-6.2-13.8-13.8V20c0-7.6,6.2-13.8,13.8-13.8h23.7c7.6,0,13.8,6.2,13.8,13.8V43.7z" />
                  <path d="M32,16c-8.7,0-15.8,7.1-15.8,15.8S23.3,47.6,32,47.6s15.8-7.1,15.8-15.8S40.7,16,32,16L32,16z M32,41.7c-5.5,0-9.9-4.4-9.9-9.9S26.5,22,32,22s9.9,4.4,9.9,9.9C41.8,37.3,37.4,41.7,32,41.7z" />
                  <ellipse cx="49" cy="14.9" rx="2.1" ry="2.1" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/49123456789"
                className="text-white hover:text-[#C7B78B] transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 64 64">
                  <path d="M48.7,5.1C33.9-4.1,14.4,0.4,5.2,15.2C-1.3,25.5-1.2,38.7,5.4,49L0.5,61.7c-0.3,0.7,0.1,1.4,0.8,1.7c0.2,0.1,0.3,0.1,0.5,0.1c0.2,0,0.3,0,0.4-0.1l13.2-4.7c14.8,9.2,34.3,4.7,43.5-10.1S63.5,14.3,48.7,5.1z M47.7,41.1c-0.7,3.8-4,6.6-7.9,6.6c-4.1,0-12.1-4.9-15.4-8.3c-3.3-3.3-8.3-11.3-8.3-15.4c0-3.9,2.8-7.2,6.6-7.9h2.6c0.5,0,0.9,0.3,1.2,0.7c0,0,1.6,3.2,2.6,5.2c1.2,2.3-1,5-2.3,6.2c0.8,2,1.9,3.8,3.4,5.3c1.5,1.5,3.3,2.6,5.3,3.4c1.3-1.3,3.9-3.5,6.2-2.3c2,1,5.2,2.6,5.2,2.6c0.5,0.2,0.7,0.7,0.7,1.2L47.7,41.1L47.7,41.1z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Logo Row */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-2">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Logo lang={lang} align="left" />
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
              <a
                href={`/${lang}/termin-buchen`}
                className="bg-[#D3C392] text-white px-6 py-3 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors font-medium flex items-center uppercase tracking-wide"
                style={{ fontFamily: '"Nunito Sans", sans-serif' }}
              >
                TERMIN BUCHEN
                <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
                  <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
                  <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
                </svg>
              </a>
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
          <div className="hidden lg:flex justify-end pt-0 pb-6 mb-4">
            <Menu lang={lang} />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu open={mobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />
      
      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!mobileMenuOpen && (
        <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
          <a 
            href={`/${lang}/termin-buchen`} 
            className="w-full bg-[#D3C392] text-white px-6 py-4 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32] transition-colors font-medium flex items-center justify-center uppercase tracking-wide shadow-lg"
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
          >
            TERMIN BUCHEN
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
              <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z"/>
              <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z"/>
            </svg>
          </a>
        </div>
      )}
    </header>
  );
}
