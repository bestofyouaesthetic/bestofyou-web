import React from 'react';
import MenuDropdown from './MenuDropdown';
import { menuConfig } from '@/config/menu';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuClick: (menuName: string) => void;
}

export default function DesktopMenu({ activeMenu, onMenuClick }: DesktopMenuProps) {
  const handleMouseEnter = (menuName: string) => {
    onMenuClick(menuName);
  };

  const handleMouseLeave = () => {
    onMenuClick(''); // Close menu when mouse leaves
  };

  return (
    <div className="hidden md:flex space-x-8 items-center">
      <div
        className="relative"
        onMouseEnter={() => handleMouseEnter('behandlungen')}
        onMouseLeave={handleMouseLeave}
      >
        <button
          className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
            activeMenu === 'behandlungen' ? 'border-b-2 border-[#7A4D32]' : ''
          }`}
        >
          BEHANDLUNGEN
        </button>

        <MenuDropdown isOpen={activeMenu === 'behandlungen'} />
      </div>

      <div
        className="relative"
        onMouseEnter={() => handleMouseEnter('preise')}
        onMouseLeave={handleMouseLeave}
      >
        <button
          className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
            activeMenu === 'preise' ? 'border-b-2 border-[#7A4D32]' : ''
          }`}
        >
          PREISE
        </button>

        {activeMenu === 'preise' && (
          <div
            className="absolute top-full left-0 bg-white border-l border-r border-b border-gray-200 shadow-lg z-40 transition-all duration-150 ease-in-out opacity-100 transform translate-y-0"
            onMouseEnter={e => e.stopPropagation()}
            onMouseLeave={e => e.stopPropagation()}
          >
            <div className="py-4 px-6 min-w-[300px]">
              <div className="space-y-2">
                {menuConfig.preise.map((category, index) => (
                  <div key={index}>
                    <div className="font-semibold text-sm text-[#7A4D32] py-2 border-b border-gray-200 mb-2 uppercase tracking-wide">
                      {category.title}
                    </div>
                    {category.items.length > 0 && (
                      <ul className="space-y-1">
                        {category.items.map((item, itemIndex) => (
                          <li key={itemIndex}>
                            <a
                              href="#"
                              className="block py-1 text-base text-gray-600 hover:text-[#7A4D32] transition-colors duration-150"
                            >
                              {item}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
          activeMenu === 'magazin' ? 'border-b-2 border-[#7A4D32]' : ''
        }`}
        onClick={() => onMenuClick('magazin')}
      >
        MAGAZIN
      </button>
    </div>
  );
}
