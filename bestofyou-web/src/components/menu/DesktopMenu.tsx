import React from 'react';
import MenuDropdown from './MenuDropdown';
import { t } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import { Lang } from '@/types/translations';
import Link from 'next/link';
import { menuConfig } from '@/config/menu';

interface DesktopMenuProps {
  activeMenu: string | null;
  onMenuHover: (menuName: string) => void;
  onMenuLeave: () => void;
  onMenuClose: () => void;
  lang: Lang;
}

// Helper function to create category slug
function createCategorySlug(titleKey: string) {
  const categorySlugs: Record<string, string> = {
    botox: 'botox',
    hyaluron: 'hyaluron',
    biostimulatoren: 'biostimulatoren',
    antiAging: 'anti-aging',
    bodyshaping: 'bodyshaping',
  };
  return categorySlugs[titleKey] || titleKey;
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
      {menuConfig.behandlungen.map((category, index) => (
        <div
          key={index}
          className="relative"
          onMouseEnter={() => onMenuHover(category.titleKey)}
          onMouseLeave={onMenuLeave}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <Link
            href={`/${lang}/behandlungen/${createCategorySlug(category.titleKey)}`}
            className={`font-light tracking-wide text-gray-700 hover:text-[#C7B78B] focus:outline-none transition-colors uppercase ${
              lang === 'ar' ? 'py-4 text-base md:text-lg' : 'py-4 text-sm md:text-base'
            } ${activeMenu === category.titleKey ? 'text-[#C7B78B]' : ''}`}
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
            onClick={onMenuClose}
          >
            {t(category.titleKey, lang, menuTranslations)}
          </Link>
          <div onMouseEnter={() => onMenuHover(category.titleKey)} onMouseLeave={onMenuLeave}>
            <MenuDropdown
              isOpen={activeMenu === category.titleKey}
              lang={lang}
              onItemClick={onMenuClose}
              category={category}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
