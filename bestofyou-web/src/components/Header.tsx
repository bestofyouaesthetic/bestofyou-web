'use client';

import { useState, useRef, useEffect } from 'react';
import MobileMenu from './menu/MobileMenu';
import Logo from './Logo';
import BookAppointmentButton from './BookAppointmentButton';
import ContactBar from './ContactBar';
import DesktopTopNavigation from './DesktopTopNavigation';
import DesktopMenu from './menu/DesktopMenu';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
  showCountdown?: boolean;
}

export default function Header({ lang, showCountdown = false }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Close menu on outside click and ESC key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Open menu on hover
  const handleMenuHover = (menuName: string) => {
    setActiveMenu(menuName);
  };

  // Close menu when mouse leaves both menu item and dropdown
  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  // Force close menu (for clicks)
  const handleMenuClose = () => {
    setActiveMenu(null);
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
            <Logo />

            {/* Desktop Top Navigation */}
            <DesktopTopNavigation lang={lang} showCountdown={showCountdown} />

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
      <div className="bg-white shadow-sm border-b border-gray-200" ref={menuRef}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="hidden lg:flex justify-end pt-0 pb-3 mb-2">
            <DesktopMenu
              activeMenu={activeMenu}
              onMenuHover={handleMenuHover}
              onMenuLeave={handleMenuLeave}
              onMenuClose={handleMenuClose}
              lang={lang}
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        open={mobileMenuOpen}
        onToggle={toggleMobileMenu}
        lang={lang}
        showCountdown={showCountdown}
      />

      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!mobileMenuOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
          <BookAppointmentButton
            lang={lang}
            showCountdown={showCountdown}
            variant="primary"
            fullWidth
            className="shadow-lg !py-5 text-lg !rounded-none"
          />
        </div>
      )}
    </header>
  );
}
