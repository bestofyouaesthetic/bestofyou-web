import React from 'react';
import MenuDropdown from './MenuDropdown';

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
    </div>
  );
}
