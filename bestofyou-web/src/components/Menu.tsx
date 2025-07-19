'use client';

import React, { useState, useRef, useEffect } from 'react';
import DesktopMenu from './menu/DesktopMenu';
import MobileMenu from './menu/MobileMenu';

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
        setActiveMenu(null);
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  const handleMenuClick = (menuName: string) => {
    // Clear any existing timeout
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }

    if (menuName === '') {
      // Close menu with a small delay to allow moving mouse to dropdown
      hoverTimeoutRef.current = setTimeout(() => {
        setActiveMenu(null);
      }, 150);
    } else {
      setActiveMenu(menuName);
    }
  };

  return (
    <nav ref={menuRef}>
      {/* Desktop Menu */}
      <DesktopMenu activeMenu={activeMenu} onMenuClick={handleMenuClick} />

      {/* Mobile Menu */}
      <MobileMenu open={open} onToggle={() => setOpen(!open)} />
    </nav>
  );
}
