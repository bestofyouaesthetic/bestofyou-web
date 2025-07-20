import React from 'react';
import MenuCategory from './MenuCategory';
import { menuConfig } from '@/config/menu';

interface MenuDropdownProps {
  isOpen: boolean;
}

export default function MenuDropdown({ isOpen }: MenuDropdownProps) {
  return (
    <div
      className={`absolute left-0 bg-white border-l border-r border-b border-gray-200 shadow-lg z-40 transition-all duration-150 ease-in-out ${
        isOpen
          ? 'opacity-100 transform translate-y-0'
          : 'opacity-0 transform -translate-y-1 pointer-events-none'
      }`}
      style={{
        top: 'calc(100%)',
      }}
      onMouseEnter={e => e.stopPropagation()}
      onMouseLeave={e => e.stopPropagation()}
    >
      <div className="py-4 px-6 min-w-[1200px]">
        <div className="grid grid-cols-5 gap-6 items-start">
          {menuConfig.behandlungen.map((category, index) => (
            <MenuCategory key={index} title={category.title} items={category.items} />
          ))}
        </div>
      </div>
    </div>
  );
}
