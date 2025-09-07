'use client';

import { useState, useEffect } from 'react';
import { Lang } from '@/types/translations';
import { type MenuKey } from '@/config/menu';
import ContactBar from './ContactBar';
import DesktopTopNavigation from './DesktopTopNavigation';
import MobileMenu from './menu/MobileMenu';
import DesktopMenu from './menu/DesktopMenu';
import Logo from './Logo';
import BookAppointmentButton from './BookAppointmentButton';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (activeMenu && !(event.target as Element).closest('.menu-dropdown')) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [activeMenu]);

  const handleMenuHover = (menuKey: MenuKey) => {
    setActiveMenu(menuKey);
  };

  const handleMenuLeave = () => {
    setActiveMenu(null);
  };

  const handleMenuClose = () => {
    setActiveMenu(null);
  };

  return (
    <header className="w-full sticky top-0 left-0 right-0 z-50" dir="ltr">
      {/* Contact Bar or Countdown */}
      <ContactBar />

      {/* Logo Row */}
      <div className="bg-white">
        <div className="container-content">
          <div className="flex items-center justify-between py-1">
            {/* Logo */}
            <Logo />

            {/* Desktop Top Navigation */}
            <DesktopTopNavigation lang={lang} />

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button
                onClick={toggleMobileMenu}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700"
              >
                {isMobileMenuOpen ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Navigation */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="container-content">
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
      <MobileMenu open={isMobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />

      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!isMobileMenuOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
          <BookAppointmentButton
            lang={lang}
            variant="primary"
            fullWidth
            className="shadow-lg !py-5 text-lg !rounded-none"
          />
        </div>
      )}
    </header>
  );
}
