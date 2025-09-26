import React from 'react';
import { menuLabels, type MenuKey } from '@/config/menu';
import { Lang } from '@/types/translations';

interface MenuCategoryProps {
  itemKeys: MenuKey[];
  onItemClick?: () => void;
  lang: Lang;
}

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

export default function MenuCategory({ itemKeys, onItemClick, lang }: MenuCategoryProps) {
  // Sort items alphabetically
  const sortedItems = [...itemKeys].sort((a: MenuKey, b: MenuKey) =>
    menuLabels[a].localeCompare(menuLabels[b])
  );

  return (
    <div className="h-full">
      <ul className="space-y-2">
        {sortedItems.map((itemKey: MenuKey, index: number) => (
          <li key={index}>
            <a
              href={getTreatmentUrl(itemKey, lang)}
              onClick={onItemClick}
              className="block py-2 px-3 text-base text-black hover:text-[#C7B78B] hover:bg-gray-50 focus:text-[#C7B78B] focus:bg-gray-50 focus:outline-none transition-colors duration-150 rounded font-light cursor-pointer"
              style={{ fontFamily: '"Nunito Sans", sans-serif' }}
            >
              {menuLabels[itemKey]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
