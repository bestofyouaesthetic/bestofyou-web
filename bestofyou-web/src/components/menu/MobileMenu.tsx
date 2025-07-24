import React, { useState } from 'react';
import { menuConfig } from '@/config/menu';
import { t, Lang } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import Link from 'next/link';

interface MobileMenuProps {
  open: boolean;
  onToggle: () => void;
  lang: Lang;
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

export default function MobileMenu({ open, onToggle, lang }: MobileMenuProps) {
  const [currentView, setCurrentView] = useState<'main' | 'category'>('main');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleCategoryClick = (categoryKey: string) => {
    setSelectedCategory(categoryKey);
    setCurrentView('category');
  };

  const handleBackClick = () => {
    setCurrentView('main');
    setSelectedCategory(null);
  };

  const selectedCategoryData = selectedCategory
    ? menuConfig.behandlungen.find(cat => cat.titleKey === selectedCategory)
    : null;

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 focus:outline-none"
        onClick={onToggle}
        aria-label="Open menu"
      >
        <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div
          className="md:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
          onClick={onToggle}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed top-0 left-0 right-0 bottom-0 bg-gradient-to-br from-[#7A4D32] via-[#C7B78B] to-[#f9f6f0] z-50 transition-all duration-300 ease-in-out overflow-hidden ${
          open
            ? 'opacity-100 transform translate-x-0'
            : 'opacity-0 transform -translate-x-full pointer-events-none'
        }`}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/20">
          {currentView === 'category' ? (
            <>
              <button
                onClick={handleBackClick}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <h2 className="text-lg font-semibold text-white">
                {selectedCategory && t(selectedCategory, lang, menuTranslations)}
              </h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </>
          ) : (
            <>
              <div></div>
              <h2 className="text-lg font-semibold text-white">Menü</h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-white/20 text-white"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {currentView === 'main' ? (
            <>
              {/* Main Menu Items */}
              <div className="space-y-2">
                <Link
                  href={`/${lang}/behandlungen`}
                  className="flex items-center justify-between w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium border border-white/20 hover:bg-white/20 transition-all duration-200"
                  onClick={onToggle}
                >
                  <span>{t('behandlungen', lang, menuTranslations)}</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>

                {menuConfig.behandlungen.map((category, categoryIndex) => (
                  <button
                    key={categoryIndex}
                    onClick={() => handleCategoryClick(category.titleKey)}
                    className="flex items-center justify-between w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium border border-white/20 hover:bg-white/20 transition-all duration-200"
                  >
                    <span>{t(category.titleKey, lang, menuTranslations)}</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* Category Items */}
              {selectedCategoryData && (
                <div className="space-y-2">
                  {selectedCategoryData.itemKeys
                    .sort((a, b) =>
                      t(a, lang, menuTranslations).localeCompare(t(b, lang, menuTranslations), lang)
                    )
                    .map((itemKey, itemIndex) => (
                      <Link
                        key={itemIndex}
                        href={`/${lang}/behandlungen/${createCategorySlug(selectedCategoryData.titleKey)}/${createSlug(itemKey)}`}
                        className="flex items-center justify-between w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-medium border border-white/20 hover:bg-white/20 transition-all duration-200"
                        onClick={onToggle}
                      >
                        <span>{t(itemKey, lang, menuTranslations)}</span>
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
