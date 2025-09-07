import React from 'react';
import { menuLabels, type MenuKey } from '@/config/menu';
import { Lang } from '@/types/translations';
import Link from 'next/link';

interface MenuCategoryProps {
  titleKey: MenuKey;
  itemKeys: MenuKey[];
  lang: Lang;
  onItemClick?: () => void;
}

export default function MenuCategory({ titleKey, itemKeys, lang, onItemClick }: MenuCategoryProps) {
  // Sort items alphabetically
  const sortedItems = [...itemKeys].sort((a: MenuKey, b: MenuKey) =>
    menuLabels[a].localeCompare(menuLabels[b])
  );

  return (
    <div className="h-full">
      <ul className="space-y-2">
        {sortedItems.map((itemKey: MenuKey, index: number) => (
          <li key={index}>
            <Link
              href={`/${lang}/behandlungen/${titleKey}/${itemKey}`}
              className="block py-2 px-3 text-base text-black hover:text-[#C7B78B] hover:bg-gray-50 focus:text-[#C7B78B] focus:bg-gray-50 focus:outline-none transition-colors duration-150 rounded font-light"
              style={{ fontFamily: '"Nunito Sans", sans-serif' }}
              onClick={onItemClick}
            >
              {menuLabels[itemKey]}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
