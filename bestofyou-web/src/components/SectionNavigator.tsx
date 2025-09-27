'use client';

import React, { useState, useEffect } from 'react';

interface SectionNavigatorProps {
  sections: Array<{
    id: string;
    title: string;
  }>;
  className?: string;
}

export default function SectionNavigator({ sections, className = '' }: SectionNavigatorProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [topOffset, setTopOffset] = useState<number>(164); // Increased to 164px to clear header

  useEffect(() => {
    const calculateTopOffset = () => {
      // Look for the JobAnnouncementBanner more specifically
      const jobBanner = document.querySelector('[class*="bg-gray-50"][class*="border-b"]');
      let offset = 164; // Increased to 164px to clear header

      // If job banner is visible (not hidden), add its height
      if (
        jobBanner &&
        (jobBanner as HTMLElement).offsetHeight > 0 &&
        !jobBanner.classList.contains('hidden')
      ) {
        offset += (jobBanner as HTMLElement).offsetHeight;
      }

      setTopOffset(offset);
    };

    // Calculate on mount
    calculateTopOffset();

    // Use ResizeObserver and MutationObserver to watch for changes
    const resizeObserver = new ResizeObserver(calculateTopOffset);
    const mutationObserver = new MutationObserver(() => {
      setTimeout(calculateTopOffset, 100); // Small delay to ensure DOM is updated
    });

    // Observe the document body for changes
    resizeObserver.observe(document.body);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style'],
    });

    return () => {
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Don't set active section until we have a valid scroll position
      if (window.scrollY < 100) {
        setActiveSection('');
        return;
      }

      const scrollPosition = window.scrollY + topOffset - 50; // Add some buffer

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Don't call handleScroll immediately - wait for proper positioning
    const timeout = setTimeout(handleScroll, 500);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeout);
    };
  }, [sections, topOffset]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div
      className={`hidden xl:block sticky w-full z-40 bg-white/95 backdrop-blur-sm ${className}`}
      style={{ top: `${topOffset}px` }}
    >
      <nav className="flex items-center justify-center space-x-2 py-4">
        {sections.map(section => (
          <button
            key={section.id}
            onClick={() => scrollToSection(section.id)}
            className={`px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full whitespace-nowrap border ${
              activeSection === section.id
                ? 'bg-[#c7a97c] text-white border-[#c7a97c]'
                : 'text-gray-600 hover:text-[#c7a97c] hover:bg-[#E8DCC0] border-[#c7a97c]/30 hover:border-[#c7a97c]'
            }`}
          >
            {section.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
