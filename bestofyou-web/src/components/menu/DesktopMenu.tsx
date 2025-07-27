import React from 'react';
import MenuDropdown from './MenuDropdown';
import { t } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import { Lang } from '@/types/translations';
import Link from 'next/link';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuHover: (menuName: string) => void;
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
    <div className="hidden md:flex gap-8 items-center" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div
        className="relative"
        onMouseEnter={() => onMenuHover('behandlungen')}
        onMouseLeave={onMenuLeave}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <Link
          href={`/${lang}/behandlungen`}
          className={`font-semibold tracking-wide text-[#f9f6f0] focus:outline-none transition-colors duration-200 rounded-t-lg ${
            lang === 'ar'
              ? 'px-4 py-2 -mr-4 text-base md:text-lg'
              : 'px-4 py-2 -ml-4 text-sm md:text-base'
          } ${
            activeMenu === 'behandlungen'
              ? 'font-bold bg-[#E8DCC0] text-gray-600'
              : 'bg-transparent hover:bg-[#E8DCC0] hover:text-gray-600'
          }`}
          onClick={onMenuClose}
        >
          {t('behandlungen', lang, menuTranslations)}
        </Link>
        <div onMouseEnter={() => onMenuHover('behandlungen')} onMouseLeave={onMenuLeave}>
          <MenuDropdown
            isOpen={activeMenu === 'behandlungen'}
            lang={lang}
            onItemClick={onMenuClose}
          />
        </div>
      </div>
    </div>
  );
}
