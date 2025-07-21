import React from 'react';
import { t } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import { Lang } from '@/types/translations';
import Link from 'next/link';

interface MenuCategoryProps {
  titleKey: string;
  itemKeys: string[];
  lang: Lang;
  onItemClick?: () => void;
}

// Helper function to create URL-friendly slug
function createSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '') // Remove special characters except spaces and hyphens
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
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

export default function MenuCategory({ titleKey, itemKeys, lang, onItemClick }: MenuCategoryProps) {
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
            <Link
              href={`/${lang}/behandlungen/${createCategorySlug(titleKey)}/${createSlug(itemKey)}`}
              className="block py-1 text-base text-[#7A4D32] hover:text-[#f9f6f0] focus:text-[#f9f6f0] focus:outline-none transition-colors duration-150"
              onClick={onItemClick}
            >
              {t(itemKey, lang, menuTranslations)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
