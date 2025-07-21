'use client';

import React, { useState, useRef, useEffect } from 'react';
import DesktopMenu from './menu/DesktopMenu';
import MobileMenu from './menu/MobileMenu';
import { Lang } from '@/types/translations';

interface MenuProps {
  lang: Lang;
}

const MENU_STICKY =
  typeof window !== 'undefined' ? process.env.NEXT_PUBLIC_MENU_STICKY === 'true' : false;

export default function Menu({ lang }: MenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // If sticky, close menu only on outside click
  useEffect(() => {
    if (!MENU_STICKY) return;
    function handleClickAnywhere(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }
    if (activeMenu) {
      document.addEventListener('mousedown', handleClickAnywhere);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickAnywhere);
    };
  }, [activeMenu]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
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
    if (MENU_STICKY) return;
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 120);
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
