import React from 'react';
import { t } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import { Lang } from '@/types/translations';

interface MenuCategoryProps {
  titleKey: string;
  itemKeys: string[];
  lang: Lang;
}

export default function MenuCategory({ titleKey, itemKeys, lang }: MenuCategoryProps) {
  // Sort items alphabetically
  const sortedItems = [...itemKeys].sort((a, b) =>
    t(a, lang, menuTranslations).localeCompare(t(b, lang, menuTranslations), lang)
  );

  return (
    <div className="h-full">
      <div className="font-semibold text-lg uppercase text-[#7A4D32] py-2 border-b border-[#C7B78B] mb-2 tracking-wide h-16 flex items-center leading-tight">
        <span className="break-words">{t(titleKey, lang, menuTranslations)}</span>
      </div>
      <ul className="space-y-1">
        {sortedItems.map((itemKey, index) => (
          <li key={index}>
            <a
              href="#"
              className="block py-1 text-base text-[#7A4D32] hover:text-[#f9f6f0] focus:text-[#f9f6f0] focus:outline-none transition-colors duration-150"
            >
              {t(itemKey, lang, menuTranslations)}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
