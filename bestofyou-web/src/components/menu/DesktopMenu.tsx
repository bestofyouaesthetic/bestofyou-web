import React from 'react';
import MenuDropdown from './MenuDropdown';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuClick: (menuName: string) => void;
}

export default function DesktopMenu({ activeMenu, onMenuClick }: DesktopMenuProps) {
  return (
    <div className="hidden md:flex space-x-8 items-center">
      <div className="relative">
        <button
          className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
            activeMenu === 'behandlungen' ? 'border-b-2 border-[#7A4D32]' : ''
          }`}
          onClick={() => onMenuClick('behandlungen')}
        >
          BEHANDLUNGEN
        </button>

        <MenuDropdown isOpen={activeMenu === 'behandlungen'} />
      </div>

      <button
        className={`font-semibold text-base md:text-lg tracking-wide text-[#7A4D32] hover:text-[#5F5F5F] transition-colors duration-200 pb-1 ${
          activeMenu === 'preise' ? 'border-b-2 border-[#7A4D32]' : ''
        }`}
        onClick={() => onMenuClick('preise')}
      >
        PREISE
      </button>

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
