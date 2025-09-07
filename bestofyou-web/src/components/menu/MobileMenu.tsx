import React, { useState } from 'react';
import { Lang } from '@/types/translations';
import { menuLabels, type MenuKey, menuConfig, type MenuItem } from '@/config/menu';
import NavItem from '../NavItem';
import BookAppointmentButton from '../BookAppointmentButton';
import Link from 'next/link';

// Function to convert menu key to URL path
const getMenuUrlPath = (menuKey: MenuKey): string => {
  const urlMapping: Record<MenuKey, string> = {
    antiAging: 'anti-aging',
    bodyshaping: 'bodyshaping',
    botox: 'botox',
    hyaluron: 'hyaluron',
    biostimulatoren: 'biostimulatoren',
    // Add other mappings as needed
    behandlungen: 'behandlungen',
    augenbrauenlifting: 'augenbrauenlifting',
    migraeneBehandlung: 'migraenebehandlung',
    schwitzenBehandlung: 'schwitzenbehandlung',
    zaehneknirschenBehandlung: 'zaehneknirschenbehandlung',
    bunnyLines: 'bunnylines',
    gesichtsverschmaelerung: 'gesichtsverschmaelerung',
    gummySmile: 'gummysmile',
    kraehenfuesse: 'kraehenfuesse',
    lipFlip: 'lipflip',
    stirnfalten: 'stirnfalten',
    microBotox: 'microbotox',
    mundwinkelAnheben: 'mundwinkelanheben',
    nasenspitzeAnheben: 'nasenspitzeanheben',
    zornesfalte: 'zornesfalte',
    hyaluronidase: 'hyaluronidase',
    jawlineContouring: 'jawlinecontouring',
    kinnaufbau: 'kinnaufbau',
    lippenAufspritzen: 'lippenaufspritzen',
    marionettenfalten: 'marionettenfalten',
    mundfalten: 'mundfalten',
    nasenkorrektur: 'nasenkorrektur',
    russianLipps: 'russianlipps',
    nasolabialfalte: 'nasolabialfalte',
    traenenrinne: 'traenenrinne',
    vLift: 'vlift',
    wangenaufbau: 'wangenaufbau',
    polynukleotide: 'polynukleotide',
    prpBehandlung: 'prpbehandlung',
    profhilo: 'profhilo',
    radiesse: 'radiesse',
    sculptra: 'sculptra',
    skinbooster: 'skinbooster',
    prpBehandlungAntiAging: 'prpbehandlungantiaging',
    mesotherapie: 'mesotherapie',
    halsstraffung: 'halsstraffung',
    dekolleteVerjuengung: 'dekolleteverjuengung',
    handverjuengung: 'handverjuengung',
    fadenlifting: 'fadenlifting',
    sonnengeschaedigteHaut: 'sonnengeschaedigtehaut',
    abnehmespritze: 'abnehmespritze',
    lipolyse: 'lipolyse',
    sculptraBody: 'sculptrabody',
  };

  return urlMapping[menuKey] || menuKey.toLowerCase();
};

interface MobileMenuProps {
  open: boolean;
  onToggle: () => void;
  lang: Lang;
}

export default function MobileMenu({ open, onToggle, lang }: MobileMenuProps) {
  const [currentView, setCurrentView] = useState<'main' | 'category'>('main');
  const [selectedCategory, setSelectedCategory] = useState<MenuKey | null>(null);

  const handleCategoryClick = (categoryKey: MenuKey) => {
    setSelectedCategory(categoryKey);
    setCurrentView('category');
  };

  const handleBackClick = () => {
    setCurrentView('main');
    setSelectedCategory(null);
  };

  const selectedCategoryData = selectedCategory
    ? menuConfig.find((cat: MenuItem) => cat.titleKey === selectedCategory)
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
                {selectedCategory && menuLabels[selectedCategory]}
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
          <BookAppointmentButton lang={lang} className="w-full" />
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
                {menuConfig.map((category: MenuItem, categoryIndex: number) => (
                  <div
                    key={categoryIndex}
                    className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
                    style={{ animationDelay: `${categoryIndex * 50}ms` }}
                  >
                    {/* Main clickable area for landing page */}
                    <Link
                      href={`/${lang}/behandlungen/${getMenuUrlPath(category.titleKey)}`}
                      className="flex-1 flex items-center justify-between"
                      onClick={onToggle}
                    >
                      <div className="flex items-center space-x-2">
                        <svg
                          className="w-4 h-4 text-gray-400 flex-shrink-0"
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
                        <span>{menuLabels[category.titleKey]}</span>
                      </div>
                    </Link>

                    {/* Submenu button */}
                    <button
                      onClick={() => handleCategoryClick(category.titleKey)}
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors ml-6"
                      aria-label={`Open ${menuLabels[category.titleKey]} submenu`}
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
                <div className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200">
                  <NavItem href={`/${lang}/preise`} featureId="prices">
                    Preise
                  </NavItem>
                </div>
                <div className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200">
                  <NavItem href={`/${lang}/kontakt?source=mobile-menu-contact`}>Kontakt</NavItem>
                </div>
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
                    .sort((a: MenuKey, b: MenuKey) => menuLabels[a].localeCompare(menuLabels[b]))
                    .map((itemKey: MenuKey, itemIndex: number) => (
                      <Link
                        key={itemIndex}
                        href={`/${lang}/behandlungen/${getMenuUrlPath(selectedCategoryData.titleKey)}/${getMenuUrlPath(itemKey)}`}
                        className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200"
                        onClick={onToggle}
                        style={{ animationDelay: `${itemIndex * 50}ms` }}
                      >
                        <span>{menuLabels[itemKey]}</span>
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
