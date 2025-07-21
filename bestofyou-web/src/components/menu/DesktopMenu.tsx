import React from 'react';
import MenuDropdown from './MenuDropdown';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuHover: (menuName: string) => void;
  onMenuLeave: () => void;
}

export default function DesktopMenu({ activeMenu, onMenuHover, onMenuLeave }: DesktopMenuProps) {
  return (
    <div className="hidden md:flex space-x-8 items-center">
      <div
        className="relative pl-[1px]"
        onMouseEnter={() => onMenuHover('behandlungen')}
        onMouseLeave={onMenuLeave}
      >
        <button
          className={`font-semibold text-sm md:text-base tracking-wide text-[#f9f6f0] hover:text-[#7A4D32] hover:bg-[#E8DCC0] hover:rounded-t-lg focus:outline-none focus:ring-2 focus:ring-[#C7B78B] transition-colors duration-200 px-4 py-2 ${
            activeMenu === 'behandlungen'
              ? 'font-bold scale-105 bg-[#E8DCC0] text-[#7A4D32] rounded-t-lg'
              : ''
          }`}
          tabIndex={0}
        >
          BEHANDLUNGEN
        </button>
        <div onMouseEnter={() => onMenuHover('behandlungen')} onMouseLeave={onMenuLeave}>
          <MenuDropdown isOpen={activeMenu === 'behandlungen'} />
        </div>
      </div>
    </div>
  );
}
