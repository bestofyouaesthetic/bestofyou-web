import React from 'react';

interface SectionNavigatorProps {
  sections: Array<{
    id: string;
    title: string;
  }>;
  className?: string;
}

export default function SectionNavigator({ sections, className = '' }: SectionNavigatorProps) {
  return (
    <div className={`hidden xl:block sticky top-[164px] w-full z-40 backdrop-blur-sm ${className}`}>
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
  );
}
