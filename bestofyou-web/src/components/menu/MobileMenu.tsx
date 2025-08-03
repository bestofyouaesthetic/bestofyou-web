import React, { useState } from 'react';
import { menuConfig } from '@/config/menu';
import { t, Lang } from '@/types/translations';
import { menuTranslations } from '@/translations/menu';
import CTAButton from '../CTAButton';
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
        className={`md:hidden fixed top-0 left-0 right-0 bottom-0 bg-white z-[9999] transition-all duration-500 ease-out overflow-hidden`}
        style={{
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          height: '100dvh',
          width: '100vw',
          maxWidth: '100vw',
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
        }}
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          {currentView === 'category' ? (
            <>
              <button
                onClick={handleBackClick}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700"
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
              <h2 className="text-lg font-semibold text-gray-700">
                {selectedCategory && t(selectedCategory, lang, menuTranslations)}
              </h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700"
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
              <h2 className="text-lg font-semibold text-gray-700">Menü</h2>
              <button
                onClick={onToggle}
                className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700"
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

        {/* Termin Buchen Button */}
        <div className="px-6 py-4 border-b border-gray-200">
          <CTAButton
            href={`/${lang}/termin-buchen`}
            variant="secondary"
            fullWidth
            className="flex items-center justify-center"
          >
            TERMIN BUCHEN
            <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
              <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
              <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
            </svg>
          </CTAButton>
        </div>

        {/* Content */}
        <div
          className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-4"
          style={{
            height: 'calc(100dvh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
            maxHeight:
              'calc(100dvh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
          }}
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
                {menuConfig.behandlungen.map((category, categoryIndex) => (
                  <div
                    key={categoryIndex}
                    className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
                    style={{ animationDelay: `${categoryIndex * 50}ms` }}
                  >
                    {/* Main clickable area for landing page */}
                    <Link
                      href={`/${lang}/behandlungen/${createCategorySlug(category.titleKey)}`}
                      className="flex-1 flex items-center justify-between"
                      onClick={onToggle}
                    >
                      <div className="flex items-center space-x-3">
                        <span>{t(category.titleKey, lang, menuTranslations)}</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-sm text-gray-500 font-normal">Übersicht</span>
                          <svg
                            className="w-4 h-4 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </div>
                      </div>
                    </Link>

                    {/* Submenu button */}
                    <button
                      onClick={() => handleCategoryClick(category.titleKey)}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ml-2"
                      aria-label={`Open ${t(category.titleKey, lang, menuTranslations)} submenu`}
                    >
                      <svg
                        className="w-5 h-5 text-gray-600"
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
                ))}

                {/* Lower Menu Items */}
                <a
                  href={`/${lang}/preise`}
                  className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
                >
                  <span>Preise</span>
                  <div></div>
                </a>
                <a
                  href={`/${lang}/kontakt`}
                  className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
                >
                  <span>Kontakt</span>
                  <div></div>
                </a>
              </div>
            </div>

            {/* Category View */}
            <div
              className={`w-full max-w-full transition-all duration-500 ease-out ${
                currentView === 'category' && selectedCategoryData
                  ? 'translate-x-0 opacity-100'
                  : 'translate-x-full opacity-0 absolute top-0 left-0'
              }`}
            >
              <div className="space-y-2 pb-24 h-full overflow-y-auto">
                {selectedCategoryData &&
                  selectedCategoryData.itemKeys
                    .sort((a, b) =>
                      t(a, lang, menuTranslations).localeCompare(t(b, lang, menuTranslations), lang)
                    )
                    .map((itemKey, itemIndex) => (
                      <Link
                        key={itemIndex}
                        href={`/${lang}/behandlungen/${createCategorySlug(selectedCategoryData.titleKey)}/${createSlug(itemKey)}`}
                        className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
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
