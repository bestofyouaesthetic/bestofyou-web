'use client';

import { useState, useEffect } from 'react';
import { Lang } from '@/types/translations';
import { type MenuKey } from '@/config/menu';
import ContactBar from './ContactBar';
import DesktopTopNavigation from './DesktopTopNavigation';
import MobileMenu from './menu/MobileMenu';
import DesktopMenu from './menu/DesktopMenu';
import MobileMenuToggle from './menu/MobileMenuToggle';
import Logo from './Logo';
import BookAppointmentButton from './BookAppointmentButton';
import JobAnnouncementBanner from './JobAnnouncementBanner';

interface HeaderProps {
  lang: Lang;
}

export default function Header({ lang }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [showCompactHeader, setShowCompactHeader] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Calculate when to show compact header
  useEffect(() => {
    const handleScroll = () => {
      // Get the actual header element
      const header = document.querySelector('header');
      if (!header) return;

      // Get the menu row (last section before it becomes sticky)
      const menuRow = header.querySelector('.primary-navigation');
      if (!menuRow) return;

      // Calculate the offset where menu row would leave viewport
      const menuRect = menuRow.getBoundingClientRect();

      // Show compact header slightly before menu scrolls out (10px buffer to prevent gap)
      const menuHasScrolledOut = menuRect.bottom <= 10;
      setShowCompactHeader(menuHasScrolledOut);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <>
      {/* Original Header - scrolls naturally */}
      <header className="w-full relative z-40" dir="ltr">
        {/* Contact Bar or Countdown */}
        <ContactBar lang={lang} />

        {/* Job Announcement Banner */}
        <JobAnnouncementBanner lang={lang} />

        {/* Logo Row */}
        <div className="bg-white">
          <div className="container-content">
            <div className="flex items-center justify-between py-1">
              {/* Logo */}
              <Logo />

              {/* Desktop Top Navigation */}
              <DesktopTopNavigation lang={lang} />

              {/* Mobile Menu Button */}
              <MobileMenuToggle isOpen={isMobileMenuOpen} onToggle={toggleMobileMenu} />
            </div>
          </div>
        </div>

        {/* Primary Navigation */}
        <div className="primary-navigation bg-white shadow-sm border-b border-gray-200">
          <div className="container-content">
            <div className="hidden lg:flex justify-end pt-0 pb-3 mb-2">
              <DesktopMenu
                activeMenu={showCompactHeader ? null : activeMenu}
                onMenuHover={showCompactHeader ? () => {} : handleMenuHover}
                onMenuLeave={showCompactHeader ? () => {} : handleMenuLeave}
                onMenuClose={showCompactHeader ? () => {} : handleMenuClose}
                lang={lang}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Compact Sticky Header - appears when original scrolls out */}
      {showCompactHeader && (
        <div
          className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md border-b border-gray-200"
          style={{
            animation: 'slideDown 0.3s ease-out',
          }}
        >
          <div className="container-content">
            {/* Desktop Compact Header */}
            <div className="hidden lg:flex items-center justify-between py-0">
              {/* Logo - 25% smaller */}
              <div className="mr-5 scale-75 origin-left -ml-2">
                <Logo />
              </div>

              {/* Menu Items - Original size with reduced gaps */}
              <div className="flex-1 compact-menu">
                <DesktopMenu
                  activeMenu={activeMenu}
                  onMenuHover={handleMenuHover}
                  onMenuLeave={handleMenuLeave}
                  onMenuClose={handleMenuClose}
                  lang={lang}
                />
              </div>

              {/* Termin Buchen Button - 25% smaller */}
              <div className="ml-4 scale-75 origin-right -mr-2">
                <BookAppointmentButton variant="primary" lang={lang} />
              </div>
            </div>

            {/* Mobile Compact Header */}
            <div className="lg:hidden flex items-center justify-between py-1">
              {/* Logo */}
              <Logo />

              {/* Mobile Menu Button */}
              <MobileMenuToggle isOpen={isMobileMenuOpen} onToggle={toggleMobileMenu} />
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <MobileMenu open={isMobileMenuOpen} onToggle={toggleMobileMenu} lang={lang} />

      {/* Mobile Termin Buchen Button - Fixed at bottom when menu closed */}
      {!isMobileMenuOpen && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
          <BookAppointmentButton
            variant="primary"
            fullWidth
            className="shadow-lg !py-5 text-lg !rounded-none"
            lang={lang}
          />
        </div>
      )}
    </>
  );
}
