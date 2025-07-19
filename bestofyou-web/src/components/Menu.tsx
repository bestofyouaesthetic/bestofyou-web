'use client';

import React, { useState, useRef, useEffect } from 'react';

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
      <div className="hidden md:flex space-x-8 items-center">
        <div className="relative">
          <button
            className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
              activeMenu === 'behandlungen' ? 'border-b-2 border-[#7A4D32]' : ''
            }`}
            onClick={() => handleMenuClick('behandlungen')}
          >
            BEHANDLUNGEN
          </button>

          {/* Behandlungen Dropdown */}
          <div
            className={`absolute top-full left-0 bg-[#f9f6f0] border-l border-r border-b border-gray-200 shadow-lg z-40 transition-all duration-150 ease-in-out ${
              activeMenu === 'behandlungen'
                ? 'opacity-100 transform translate-y-0'
                : 'opacity-0 transform -translate-y-1 pointer-events-none'
            }`}
          >
            <ul className="py-2 min-w-[200px] px-4">
              <li>
                <a
                  href="#"
                  className="block py-2 text-sm text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
                >
                  BOTOX & MUSKELRELAXANS
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-2 text-sm text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
                >
                  HYALURON & VOLUMENAUFBAU
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative">
          <button
            className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
              activeMenu === 'preise' ? 'border-b-2 border-[#7A4D32]' : ''
            }`}
            onClick={() => handleMenuClick('preise')}
          >
            PREISE
          </button>

          {/* Preise Dropdown */}
          <div
            className={`absolute top-full left-0 bg-[#f9f6f0] border-l border-r border-b border-gray-200 shadow-lg z-40 transition-all duration-150 ease-in-out ${
              activeMenu === 'preise'
                ? 'opacity-100 transform translate-y-0'
                : 'opacity-0 transform -translate-y-1 pointer-events-none'
            }`}
          >
            <ul className="py-2 min-w-[200px] px-4">
              <li>
                <a
                  href="#"
                  className="block py-2 text-sm text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
                >
                  PREISLISTE
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block py-2 text-sm text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
                >
                  PAKETE & ANGEBOTE
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex items-center px-3 py-2 border rounded text-[#7A4D32] border-[#7A4D32] focus:outline-none"
        onClick={() => setOpen(!open)}
        aria-label="Open menu"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#f9f6f0] shadow-lg z-40 transition-all duration-300 ease-in-out ${
          open
            ? 'opacity-100 transform translate-y-0'
            : 'opacity-0 transform -translate-y-2 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col py-4 px-4">
          <li className="font-semibold text-sm text-[#7A4D32] py-2 border-b-2 border-[#7A4D32] mb-2 text-left">
            BEHANDLUNGEN
          </li>
          <li>
            <a
              href="#"
              className="block py-2 text-xs text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
            >
              BOTOX & MUSKELRELAXANS
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block py-2 text-xs text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
            >
              HYALURON & VOLUMENAUFBAU
            </a>
          </li>
          <li className="font-semibold text-sm text-[#7A4D32] py-2 border-b-2 border-[#7A4D32] mb-2 mt-4 text-left">
            PREISE
          </li>
          <li>
            <a
              href="#"
              className="block py-2 text-xs text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
            >
              PREISLISTE
            </a>
          </li>
          <li>
            <a
              href="#"
              className="block py-2 text-xs text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left"
            >
              PAKETE & ANGEBOTE
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
