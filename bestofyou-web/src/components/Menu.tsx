'use client';

import React, { useState, useRef, useEffect } from 'react';
import DesktopMenu from './menu/DesktopMenu';
import MobileMenu from './menu/MobileMenu';

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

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

  const handleMenuClick = (menuName: string) => {
    if (activeMenu === menuName) {
      setOpen(false);
      setActiveMenu(null);
    } else {
      setOpen(true);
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
