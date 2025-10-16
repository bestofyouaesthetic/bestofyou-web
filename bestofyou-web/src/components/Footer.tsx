import React from 'react';
import Link from 'next/link';
import CookieSettingsButton from './CookieSettingsButton';
import BookAppointmentButton from './BookAppointmentButton';
import { menuConfig, menuLabels, type MenuKey, type MenuItem } from '@/config/menu';
import { Lang } from '@/types/translations';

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

export default function Footer() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  // Try to extract the language from the current path, fallback to 'de'
  const langMatch = pathname.match(/^\/(\w{2})/);
  const lang: Lang = (langMatch ? langMatch[1] : 'de') as Lang;

  return (
    <footer className="bg-[#2C2C2C] text-white pb-20 lg:pb-0">
      {/* Main Footer Content */}
      <div className="container-content py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Section - Practice Information */}
          <div>
            {/* Section Title */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
                <span className="text-sm font-medium text-[#C7B78B] tracking-wide uppercase">
                  UNSERE PRAXIS
                </span>
              </div>
            </div>

            {/* Practice Name */}
            <div className="mb-8">
              <h3 className="text-3xl font-serif font-light text-white mb-6">
                Best of You
                <br />
                <span className="tracking-wider">Aesthetics</span>
              </h3>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Social Media Icons */}
              <div className="mb-4 flex space-x-4">
                <a
                  href="https://www.instagram.com/bestofyou_aesthetic/"
                  target="_blank"
                  className="text-white hover:text-[#C7B78B] transition-colors"
                >
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 64 64">
                    <path d="M43.8,0.3H20.1C9.2,0.3,0.4,9.1,0.4,20v23.7c0,10.9,8.8,19.7,19.7,19.7h23.7c10.9,0,19.7-8.8,19.7-19.7V20C63.6,9.1,54.7,0.3,43.8,0.3z M57.6,43.7c0,7.6-6.2,13.8-13.8,13.8H20.1c-7.6,0-13.8-6.2-13.8-13.8V20c0-7.6,6.2-13.8,13.8-13.8h23.7c7.6,0,13.8,6.2,13.8,13.8V43.7z" />
                    <path d="M32,16c-8.7,0-15.8,7.1-15.8,15.8S23.3,47.6,32,47.6s15.8-7.1,15.8-15.8S40.7,16,32,16L32,16z M32,41.7c-5.5,0-9.9-4.4-9.9-9.9S26.5,22,32,22s9.9,4.4,9.9,9.9C41.8,37.3,37.4,41.7,32,41.7z" />
                    <ellipse cx="49" cy="14.9" rx="2.1" ry="2.1" />
                  </svg>
                </a>
                {/* Facebook link hidden for now
                <a
                  href="https://www.facebook.com/bestofyouaesthetics"
                  target="_blank"
                  className="text-white hover:text-[#C7B78B] transition-colors"
                >
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                */}
              </div>

              <div>
                <h4 className="text-white font-medium mb-2">Best of You Aesthetics Bonn</h4>
                <p className="text-white text-sm">Am Michaelshof 4A 3.OG</p>
                <p className="text-white text-sm">53177 Bonn</p>
              </div>

              {/* Opening Status */}
              <div>
                <p className="text-[#C7B78B] text-sm font-medium">Eröffnung in Kürze</p>
                <p className="text-white text-sm">Termine ab Oktober 2025</p>
              </div>

              {/* Appointment Button */}
              <div className="max-w-fit">
                <BookAppointmentButton variant="footer" />
              </div>
            </div>
          </div>

          {/* Right Section - Treatments */}
          <div>
            {/* Section Title */}
            <div className="mb-8">
              <div className="flex items-center mb-4">
                <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
                <span className="text-sm font-medium text-[#C7B78B] tracking-wide uppercase">
                  BEHANDLUNGEN
                </span>
              </div>
            </div>

            {/* Treatments List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {menuConfig.map((category: MenuItem) => {
                const sortedItems = [...category.itemKeys].sort((a: MenuKey, b: MenuKey) =>
                  menuLabels[a].localeCompare(menuLabels[b])
                );
                const visibleItems = sortedItems.slice(0, 3);
                const remainingCount = sortedItems.length - 3;

                return (
                  <div key={category.titleKey} className="space-y-3">
                    {/* Category Title with Link */}
                    <Link
                      href={`/${lang}/behandlungen/${category.titleKey}`}
                      className="block text-[#C7B78B] font-medium text-sm mb-2 hover:text-white transition-colors cursor-pointer"
                    >
                      {menuLabels[category.titleKey]}
                    </Link>

                    {/* Individual Treatments */}
                    {visibleItems.map((itemKey: MenuKey) => (
                      <Link
                        key={itemKey}
                        href={getTreatmentUrl(itemKey, lang)}
                        className="block text-white text-sm hover:text-[#C7B78B] transition-colors cursor-pointer"
                      >
                        {menuLabels[itemKey]}
                      </Link>
                    ))}
                    {remainingCount > 0 && (
                      <span className="block text-gray-400 text-xs italic">
                        + {remainingCount} weitere
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Section */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            {/* Copyright */}
            <div className="text-white">
              <div>© {new Date().getFullYear()} Best of You Aesthetics</div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-white">
              <Link
                href={`/${lang}/datenschutz`}
                className="hover:text-[#C7B78B] transition-colors"
              >
                Datenschutz
              </Link>
              <Link href={`/${lang}/impressum`} className="hover:text-[#C7B78B] transition-colors">
                Impressum
              </Link>
              <CookieSettingsButton label="Cookie-Einstellungen" mode="settings" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
