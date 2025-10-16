'use client';

import React, { useState, useEffect, useRef } from 'react';

interface SectionNavigatorProps {
  sections: Array<{
    id: string;
    title: string;
  }>;
  className?: string;
}

export default function SectionNavigator({ sections, className = '' }: SectionNavigatorProps) {
  const [isSticky, setIsSticky] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const [navTop, setNavTop] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!navRef.current) return;

      // Get the original position of the navigator
      const rect = navRef.current.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      // Calculate the absolute position
      if (!isSticky && navTop === 0) {
        setNavTop(scrollTop + rect.top);
      }

      // Show sticky version when scrolled past the original position
      if (scrollTop > navTop - 10) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [navTop, isSticky]);

  return (
    <>
      {/* Original Navigator - scrolls with page */}
      <div ref={navRef} className={`hidden xl:block w-full ${className}`}>
        <nav className="flex items-center justify-center space-x-2 py-4 bg-white/95 backdrop-blur-sm border-b border-gray-200">
          {sections.map(section => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full whitespace-nowrap border text-gray-600 hover:text-[#c7a97c] hover:bg-[#E8DCC0] border-[#c7a97c]/30 hover:border-[#c7a97c]"
            >
              {section.title}
            </a>
          ))}
        </nav>
      </div>

      {/* Sticky Navigator - appears when scrolled */}
      {isSticky && (
        <div className="hidden xl:block fixed top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-md">
          <nav className="flex items-center justify-center space-x-2 py-4">
            {sections.map(section => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full whitespace-nowrap border text-gray-600 hover:text-[#c7a97c] hover:bg-[#E8DCC0] border-[#c7a97c]/30 hover:border-[#c7a97c]"
              >
                {section.title}
              </a>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
