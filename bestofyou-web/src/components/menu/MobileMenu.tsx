import React, { useState } from 'react';
import { menuConfig } from '@/config/menu';
import { t, Lang } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';

interface MobileMenuProps {
  open: boolean;
  onToggle: () => void;
  lang: Lang;
}

export default function MobileMenu({ open, onToggle, lang }: MobileMenuProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set());

  const toggleCategory = (categoryIndex: number) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryIndex)) {
      newExpanded.delete(categoryIndex);
    } else {
      newExpanded.add(categoryIndex);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex items-center px-3 py-2 border rounded text-[#7A4D32] border-[#7A4D32] focus:outline-none"
        onClick={onToggle}
        aria-label="Open menu"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Menu Overlay */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onToggle} />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed top-20 left-0 right-0 bottom-0 bg-white shadow-lg z-50 transition-all duration-300 ease-in-out overflow-y-auto ${
          open
            ? 'opacity-100 transform translate-x-0'
            : 'opacity-0 transform -translate-x-full pointer-events-none'
        }`}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="py-4 px-4">
          {/* BEHANDLUNGEN Section */}
          <div className="font-semibold text-sm text-[#7A4D32] py-2 border-b-2 border-[#7A4D32] mb-4 text-left">
            {t('behandlungen', lang, menuTranslations)}
          </div>

          {menuConfig.behandlungen.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-2">
              {/* Category Header - Clickable */}
              <button
                onClick={() => toggleCategory(categoryIndex)}
                className="w-full text-left font-semibold text-sm text-[#7A4D32] py-3 px-2 border-b border-gray-200 uppercase tracking-wide flex justify-between items-center hover:bg-gray-50 transition-colors duration-150"
              >
                <span>{t(category.titleKey, lang, menuTranslations)}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    expandedCategories.has(categoryIndex) ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Category Items - Collapsible with Flexible Height */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  expandedCategories.has(categoryIndex)
                    ? 'max-h-screen opacity-100'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="overflow-y-auto min-h-0 max-h-96 py-2">
                  <ul className="space-y-1">
                    {[...category.itemKeys]
                      .sort((a, b) =>
                        t(a, lang, menuTranslations).localeCompare(
                          t(b, lang, menuTranslations),
                          lang
                        )
                      )
                      .map((itemKey, itemIndex) => (
                        <li key={itemIndex}>
                          <a
                            href="#"
                            className="block py-2 text-sm text-gray-700 hover:text-[#7A4D32] transition-colors duration-150 text-left pl-6 pr-2 hover:bg-gray-50"
                          >
                            {t(itemKey, lang, menuTranslations)}
                          </a>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
