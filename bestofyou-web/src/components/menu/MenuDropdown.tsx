import React from 'react';
import { menuConfig } from '@/config/menu';
import MenuCategory from './MenuCategory';
import { Lang } from '@/types/translations';

interface MenuDropdownProps {
  isOpen: boolean;
  lang: Lang;
  onItemClick?: () => void;
}

export default function MenuDropdown({ isOpen, lang, onItemClick }: MenuDropdownProps) {
  return (
    <div
      className={`absolute shadow-lg z-40 transition-all duration-150 ease-in-out ${
        isOpen
          ? 'opacity-100 transform translate-y-0'
          : 'opacity-0 transform -translate-y-1 pointer-events-none'
      }`}
      style={{
        top: 'calc(100%)',
        [lang === 'ar' ? 'right' : 'left']: lang === 'ar' ? '-16px' : '-16px',
        background: '#E8DCC0',
        borderRadius: '0 0 8px 8px',
      }}
    >
      <div className="py-8 px-8 min-w-[1200px]">
        <div className="grid grid-cols-5 gap-8 items-start">
          {menuConfig.behandlungen.map((category, index) => (
            <MenuCategory
              key={index}
              titleKey={category.titleKey}
              itemKeys={category.itemKeys}
              lang={lang}
              onItemClick={onItemClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
