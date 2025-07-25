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
      {/* Mobile Menu Overlay */}
      {open && (
        <div
          className="md:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-[9998]"
          onClick={onToggle}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed top-0 left-0 right-0 bottom-0 bg-[#E8DCC0] z-[9999] transition-all duration-500 ease-out overflow-hidden pt-safe pb-safe`}
        style={{
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          minHeight: '100dvh',
          width: '100vw',
          maxWidth: '100vw',
        }}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#7A4D32]/20">
          {currentView === 'category' ? (
            <>
              <button
                onClick={handleBackClick}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-[#7A4D32]/20 text-[#7A4D32]"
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
              <h2 className="text-lg font-semibold text-[#7A4D32]">
                {selectedCategory === 'behandlungen'
                  ? t('behandlungen', lang, menuTranslations)
                  : selectedCategory && t(selectedCategory, lang, menuTranslations)}
              </h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-[#7A4D32]/20 text-[#7A4D32]"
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
              <h2 className="text-lg font-semibold text-[#7A4D32]">Menü</h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-[#7A4D32]/20 text-[#7A4D32]"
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
        <div
          className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-4"
          style={{ height: 'calc(100vh - 80px)' }}
        >
          <div className="relative w-full max-w-full h-full">
            {/* Main View */}
            <div
              className={`w-full max-w-full transition-all duration-500 ease-out ${
                currentView === 'main'
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-full opacity-0 absolute top-0 left-0'
              }`}
            >
              <div className="space-y-2 pb-4">
                <button
                  onClick={() => handleCategoryClick('behandlungen')}
                  className="flex items-center justify-between w-full p-4 rounded-xl bg-[#7A4D32]/10 text-[#7A4D32] font-medium border border-[#7A4D32]/20 hover:bg-[#7A4D32]/20 transition-all duration-200 hover:scale-[1.02]"
                >
                  <span>{t('behandlungen', lang, menuTranslations)}</span>
                  <svg
                    className={`w-5 h-5 transition-transform duration-200 ${lang === 'ar' ? 'rotate-180' : ''}`}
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
                </button>
              </div>
            </div>

            {/* Category View */}
            <div
              className={`w-full max-w-full transition-all duration-500 ease-out ${
                currentView === 'category' && selectedCategory === 'behandlungen'
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-full opacity-0 absolute top-0 left-0'
              }`}
            >
              <div className="space-y-2 pb-4 h-full overflow-y-auto">
                {menuConfig.behandlungen.map((category, categoryIndex) => (
                  <button
                    key={categoryIndex}
                    onClick={() => handleCategoryClick(category.titleKey)}
                    className="flex items-center justify-between w-full p-4 rounded-xl bg-[#7A4D32]/10 text-[#7A4D32] font-medium border border-[#7A4D32]/20 hover:bg-[#7A4D32]/20 transition-all duration-200 hover:scale-[1.02]"
                    style={{ animationDelay: `${categoryIndex * 50}ms` }}
                  >
                    <span>{t(category.titleKey, lang, menuTranslations)}</span>
                    <svg
                      className={`w-5 h-5 transition-transform duration-200 ${lang === 'ar' ? 'rotate-180' : ''}`}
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
                  </button>
                ))}
              </div>
            </div>

            {/* Subcategory View */}
            <div
              className={`w-full max-w-full transition-all duration-500 ease-out ${
                currentView === 'category' &&
                selectedCategory !== 'behandlungen' &&
                selectedCategoryData
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-full opacity-0 absolute top-0 left-0'
              }`}
            >
              <div className="space-y-2 pb-4 h-full overflow-y-auto">
                {selectedCategoryData &&
                  selectedCategoryData.itemKeys
                    .sort((a, b) =>
                      t(a, lang, menuTranslations).localeCompare(t(b, lang, menuTranslations), lang)
                    )
                    .map((itemKey, itemIndex) => (
                      <Link
                        key={itemIndex}
                        href={`/${lang}/behandlungen/${createCategorySlug(selectedCategoryData.titleKey)}/${createSlug(itemKey)}`}
                        className="flex items-center justify-between w-full p-4 rounded-xl bg-[#7A4D32]/10 text-[#7A4D32] font-medium border border-[#7A4D32]/20 hover:bg-[#7A4D32]/20 transition-all duration-200 hover:scale-[1.02]"
                        onClick={onToggle}
                        style={{ animationDelay: `${itemIndex * 50}ms` }}
                      >
                        <span>{t(itemKey, lang, menuTranslations)}</span>
                        <svg
                          className={`w-5 h-5 transition-transform duration-200 ${lang === 'ar' ? 'rotate-180' : ''}`}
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
