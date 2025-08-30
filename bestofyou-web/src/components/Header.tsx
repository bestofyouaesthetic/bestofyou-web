'use client';

import { useState, useRef, useEffect } from 'react';
import MobileMenu from './menu/MobileMenu';
import Logo from './Logo';
import BookAppointmentButton from './BookAppointmentButton';
import ContactBar from './ContactBar';
import DesktopTopNavigation from './DesktopTopNavigation';
import DesktopMenu from './menu/DesktopMenu';
import FeatureTogglePanel from './FeatureTogglePanel';
import { Lang } from '@/types/translations';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Show feature toggle panel in development or when admin key is pressed
  const [showFeaturePanel, setShowFeaturePanel] = useState(false);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ctrl+Shift+F to toggle feature panel
      if (e.ctrlKey && e.shiftKey && e.key === 'F') {
        setShowFeaturePanel(prev => !prev);
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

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

  const handleMenuHover = (menuKey: string) => {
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
        <div className="max-w-7xl mx-auto px-6">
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
                {mobileMenuOpen ? (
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
      <MobileMenu open={mobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />

      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!mobileMenuOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
          <BookAppointmentButton
            lang={lang}
            variant="primary"
            fullWidth
            className="shadow-lg !py-5 text-lg !rounded-none"
          />
        </div>
      )}

      {/* Feature Toggle Panel */}
      <FeatureTogglePanel isVisible={showFeaturePanel} />
    </header>
  );
}
