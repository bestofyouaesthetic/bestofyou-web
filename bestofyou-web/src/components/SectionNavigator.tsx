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

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for sticky header

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i].id);
        if (element && element.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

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
      className={`hidden xl:block sticky top-56 w-full z-40 bg-white/95 backdrop-blur-sm ${className}`}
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
