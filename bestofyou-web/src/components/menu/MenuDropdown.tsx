import React from 'react';
import { MenuItem } from '@/config/menu';
import MenuCategory from './MenuCategory';
import { Lang } from '@/types/translations';

interface MenuDropdownProps {
  isOpen: boolean;
  lang: Lang;
  onItemClick?: () => void;
  category: MenuItem;
}

export default function MenuDropdown({ isOpen, lang, onItemClick, category }: MenuDropdownProps) {
  return (
    <div
      className={`menu-dropdown absolute shadow-lg z-40 transition-all duration-150 ease-in-out ${
        isOpen
          ? 'opacity-100 transform translate-y-0'
          : 'opacity-0 transform -translate-y-1 pointer-events-none'
      }`}
      style={{
        top: 'calc(100% - 1px)',
        [lang === 'ar' ? 'right' : 'left']: lang === 'ar' ? '0' : '0',
        background: 'white',
        borderRadius: '0 0 8px 8px',
        border: '1px solid #e5e7eb',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      }}
    >
      <div className="py-4 px-4 min-w-[300px]">
        <div className="w-full">
          <MenuCategory
            titleKey={category.titleKey}
            itemKeys={category.itemKeys}
            lang={lang}
            onItemClick={onItemClick}
          />
        </div>
      </div>
    </div>
  );
}
