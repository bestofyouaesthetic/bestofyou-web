import React from 'react';
import MenuDropdown from './MenuDropdown';
import { Lang } from '@/types/translations';
import { menuConfig, menuLabels, type MenuKey, type MenuItem } from '@/config/menu';

interface DesktopMenuProps {
  activeMenu: MenuKey | null;
  onMenuHover: (menuName: MenuKey) => void;
  onMenuLeave: () => void;
  onMenuClose: () => void;
  lang: Lang;
}

export default function DesktopMenu({
  activeMenu,
  onMenuHover,
  onMenuLeave,
  onMenuClose,
  lang,
}: DesktopMenuProps) {
  return (
    <div className="hidden md:flex gap-6 items-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      {menuConfig.map((category: MenuItem, index: number) => (
        <div
          key={index}
          className="relative"
          onMouseEnter={() => onMenuHover(category.titleKey)}
          onMouseLeave={onMenuLeave}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <a
            href={`/${lang}/behandlungen/${category.titleKey}`}
            className={`font-light tracking-wide text-gray-700 hover:text-[#C7B78B] focus:outline-none transition-colors uppercase cursor-pointer ${
              lang === 'ar' ? 'py-4 text-base md:text-lg' : 'py-4 text-sm md:text-base'
            } ${activeMenu === category.titleKey ? 'text-[#C7B78B]' : ''}`}
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
          >
            {menuLabels[category.titleKey]}
          </a>
          <MenuDropdown
            isOpen={activeMenu === category.titleKey}
            lang={lang}
            onItemClick={onMenuClose}
            category={category}
          />
        </div>
      ))}
    </div>
  );
}
