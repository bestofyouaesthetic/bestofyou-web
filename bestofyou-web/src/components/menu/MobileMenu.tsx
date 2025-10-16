import React, { useState } from 'react';
import { Lang } from '@/types/translations';
import { menuLabels, type MenuKey, menuConfig, type MenuItem } from '@/config/menu';
import NavItem from '../NavItem';
import BookAppointmentButton from '../BookAppointmentButton';

// Function to convert menu key to URL path
const getTreatmentUrl = (menuKey: MenuKey, lang: Lang): string => {
  const categoryMap: Record<string, string> = {
    // Botox treatments
    augenbrauenlifting: 'behandlungen/botox/augenbrauenlifting',
    migraeneBehandlung: 'behandlungen/botox/migraenebehandlung',
    schwitzenBehandlung: 'behandlungen/botox/schwitzenbehandlung',
    zaehneknirschenBehandlung: 'behandlungen/botox/zaehneknirschenbehandlung',
    bunnyLines: 'behandlungen/botox/bunnylines',
    gesichtsverschmaelerung: 'behandlungen/botox/gesichtsverschmaelerung',
    gummySmile: 'behandlungen/botox/gummysmile',
    kraehenfuesse: 'behandlungen/botox/kraehenfuesse',
    lipFlip: 'behandlungen/botox/lipflip',
    microBotox: 'behandlungen/botox/microbotox',
    mundwinkelAnheben: 'behandlungen/botox/mundwinkelanheben',
    nasenspitzeAnheben: 'behandlungen/botox/nasenspitzeanheben',
    stirnfalten: 'behandlungen/botox/stirnfalten',
    zornesfalte: 'behandlungen/botox/zornesfalte',

    // Hyaluron treatments
    hyaluronidase: 'behandlungen/hyaluron/hyaluronidase',
    jawlineContouring: 'behandlungen/hyaluron/jawlinecontouring',
    kinnaufbau: 'behandlungen/hyaluron/kinnaufbau',
    lippenAufspritzen: 'behandlungen/hyaluron/lippenaufspritzen',
    marionettenfalten: 'behandlungen/hyaluron/marionettenfalten',
    mundfalten: 'behandlungen/hyaluron/mundfalten',
    nasenkorrektur: 'behandlungen/hyaluron/nasenkorrektur',
    russianLipps: 'behandlungen/hyaluron/russianlipps',
    nasolabialfalte: 'behandlungen/hyaluron/nasolabialfalte',
    traenenrinne: 'behandlungen/hyaluron/traenenrinne',
    vLift: 'behandlungen/hyaluron/vlift',
    wangenaufbau: 'behandlungen/hyaluron/wangenaufbau',

    // Biostimulators & Skinboosters
    polynukleotide: 'behandlungen/biostimulatoren/polynukleotide',
    prpBehandlung: 'behandlungen/biostimulatoren/prpbehandlung',
    profhilo: 'behandlungen/biostimulatoren/profhilo',
    radiesse: 'behandlungen/biostimulatoren/radiesse',
    sculptra: 'behandlungen/biostimulatoren/sculptra',
    skinbooster: 'behandlungen/biostimulatoren/skinbooster',

    // Anti Aging treatments
    prpBehandlungAntiAging: 'behandlungen/anti-aging/prpbehandlungantiaging',
    mesotherapie: 'behandlungen/anti-aging/mesotherapie',
    halsstraffung: 'behandlungen/anti-aging/halsstraffung',
    dekolleteVerjuengung: 'behandlungen/anti-aging/dekolleteverjuengung',
    handverjuengung: 'behandlungen/anti-aging/handverjuengung',
    fadenlifting: 'behandlungen/anti-aging/fadenlifting',
    sonnengeschaedigteHaut: 'behandlungen/anti-aging/sonnengeschaedigtehaut',

    // Body Shaping treatments
    abnehmespritze: 'behandlungen/bodyshaping/abnehmespritze',
    lipolyse: 'behandlungen/bodyshaping/lipolyse',
    sculptraBody: 'behandlungen/bodyshaping/sculptrabody',
  };

  const path = categoryMap[menuKey];
  return path ? `/${lang}/${path}` : `/${lang}/behandlungen`;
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
          className="lg:hidden fixed inset-0 bg-black/30 backdrop-blur-sm z-[99998]"
          onClick={onToggle}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className="lg:hidden fixed top-0 left-0 right-0 bottom-0 bg-white z-[99999] transition-all duration-500 ease-out overflow-hidden"
        style={{
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          height: '100vh',
          width: '100vw',
          maxWidth: '100vw',
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
          visibility: open ? 'visible' : 'hidden',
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
          <BookAppointmentButton className="w-full" onMenuClose={onToggle} />
        </div>

        {/* Content */}
        <div
          className="flex-1 overflow-y-auto overflow-x-hidden px-6 py-4"
          style={{
            height: 'calc(100vh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
            maxHeight:
              'calc(100vh - 120px - env(safe-area-inset-top) - env(safe-area-inset-bottom))',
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
                    <a
                      href={`/${lang}/behandlungen/${category.titleKey}`}
                      onClick={onToggle}
                      className="flex-1 flex items-center justify-between"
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
                    </a>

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
                  <NavItem href={`/${lang}/preise`}>Preise</NavItem>
                </div>
                <div className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200">
                  <NavItem href={`/${lang}/termin-buchen`}>Termin buchen</NavItem>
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
                      <a
                        key={itemIndex}
                        href={getTreatmentUrl(itemKey, lang)}
                        onClick={onToggle}
                        className="flex items-center justify-between w-full p-3 text-black font-light hover:text-[#C7B78B] transition-all duration-200 text-lg border-b border-gray-200 cursor-pointer"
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
                      </a>
                    ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
