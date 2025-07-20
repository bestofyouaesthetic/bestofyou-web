import React, { useState } from 'react';
import MenuDropdown from './MenuDropdown';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuClick: (menuName: string) => void;
}

export default function DesktopMenu({ activeMenu, onMenuClick }: DesktopMenuProps) {
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = (menuName: string) => {
    setIsHovered(true);
    onMenuClick(menuName);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    onMenuClick(''); // Close menu when mouse leaves
  };

  const handleButtonClick = (menuName: string) => {
    // Toggle menu on click
    if (activeMenu === menuName) {
      onMenuClick(''); // Close if already open
    } else {
      onMenuClick(menuName); // Open if closed
    }
  };

  return (
    <div className="hidden md:flex space-x-8 items-center" onMouseLeave={handleMouseLeave}>
      <div className="relative pl-[1px]" onMouseEnter={() => handleMouseEnter('behandlungen')}>
        <button
          className={`font-semibold text-base md:text-lg tracking-wide text-[#f9f6f0] hover:text-[#C7B78B] transition-colors duration-200 ${
            activeMenu === 'behandlungen'
              ? isHovered
                ? 'border-b-4 border-[#C7B78B]'
                : 'border-b-4 border-[#f9f6f0]'
              : 'border-b-4 border-transparent'
          }`}
          onClick={() => handleButtonClick('behandlungen')}
        >
          BEHANDLUNGEN
        </button>

        <MenuDropdown isOpen={activeMenu === 'behandlungen'} />
      </div>
    </div>
  );
}
