'use client';

import React, { useState, useRef, useEffect } from 'react';
import DesktopMenu from './menu/DesktopMenu';
import MobileMenu from './menu/MobileMenu';
import { Lang } from '@/types/translations';

interface MenuProps {
  lang: Lang;
}

export default function Menu({ lang }: MenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close menu on outside click and ESC key
  useEffect(() => {
    function handleClickAnywhere(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMenu(null);
      }
    }

    if (activeMenu) {
      document.addEventListener('mousedown', handleClickAnywhere);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickAnywhere);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeMenu]);

  // Cleanup timeout on unmount
  useEffect(() => {
    const timeoutId = hoverTimeoutRef.current;
    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  // Open menu on hover
  const handleMenuHover = (menuName: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveMenu(menuName);
  };

  // Close menu when mouse leaves both menu item and dropdown
  const handleMenuLeave = () => {
    // Menu stays open on mouse leave - only closes on outside click or explicit close
    // This mimics the behavior when MENU_STICKY was true
  };

  // Force close menu (for clicks)
  const handleMenuClose = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setActiveMenu(null);
  };

  return (
    <nav ref={menuRef} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {/* Desktop Menu */}
      <DesktopMenu
        activeMenu={activeMenu}
        onMenuHover={handleMenuHover}
        onMenuLeave={handleMenuLeave}
        onMenuClose={handleMenuClose}
        lang={lang}
      />

      {/* Mobile Menu */}
      <MobileMenu open={false} onToggle={() => {}} lang={lang} />
    </nav>
  );
}
