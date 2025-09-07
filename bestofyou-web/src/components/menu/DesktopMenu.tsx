import React from 'react';
import MenuDropdown from './MenuDropdown';
import { Lang } from '@/types/translations';
import Link from 'next/link';
import { menuConfig, menuLabels, type MenuKey, type MenuItem } from '@/config/menu';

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

interface DesktopMenuProps {
  activeMenu: MenuKey | null;
  onMenuHover: (menuName: MenuKey) => void;
  onMenuLeave: () => void;
  onMenuClose: () => void;
  lang: Lang;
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
      {menuConfig.map((category: MenuItem, index: number) => (
        <div
          key={index}
          className="relative"
          onMouseEnter={() => onMenuHover(category.titleKey)}
          onMouseLeave={onMenuLeave}
          dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
          <Link
            href={`/${lang}/behandlungen/${getMenuUrlPath(category.titleKey)}`}
            className={`font-light tracking-wide text-gray-700 hover:text-[#C7B78B] focus:outline-none transition-colors uppercase ${
              lang === 'ar' ? 'py-4 text-base md:text-lg' : 'py-4 text-sm md:text-base'
            } ${activeMenu === category.titleKey ? 'text-[#C7B78B]' : ''}`}
            style={{ fontFamily: '"Nunito Sans", sans-serif' }}
          >
            {menuLabels[category.titleKey]}
          </Link>
          <MenuDropdown
            isOpen={activeMenu === category.titleKey}
            lang={lang}
            onItemClick={onMenuClose}
            category={category}
          />
        </div>
      ))}
    </div>
  );
}
