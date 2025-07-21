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
          className={`font-semibold text-sm md:text-base tracking-wide text-[#f9f6f0] hover:text-[#C7B78B] transition-colors duration-200 ${
            activeMenu === 'behandlungen'
              ? 'border-b-4 border-[#C7B78B]'
              : 'border-b-4 border-transparent'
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
