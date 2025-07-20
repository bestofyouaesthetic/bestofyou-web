import React from 'react';
import MenuCategory from './MenuCategory';
import { menuConfig } from '@/config/menu';

interface MenuDropdownProps {
  isOpen: boolean;
}

export default function MenuDropdown({ isOpen }: MenuDropdownProps) {
  return (
    <div
      className={`absolute left-0 shadow-lg z-40 transition-all duration-150 ease-in-out ${
        isOpen
          ? 'opacity-100 transform translate-y-0'
          : 'opacity-0 transform -translate-y-1 pointer-events-none'
      }`}
      style={{
        top: 'calc(100%)',
        background: '#E8DCC0',
        borderRadius: '0 0 8px 8px',
      }}
      onMouseEnter={e => e.stopPropagation()}
      onMouseLeave={e => e.stopPropagation()}
    >
      <div className="py-6 px-8 min-w-[1200px]">
        <div className="grid grid-cols-5 gap-8 items-start">
          {menuConfig.behandlungen.map((category, index) => (
            <MenuCategory key={index} title={category.title} items={category.items} />
          ))}
        </div>
      </div>
    </div>
  );
}
