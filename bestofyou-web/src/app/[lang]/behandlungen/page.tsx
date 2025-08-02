import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from '@/components/Breadcrumb';

interface TreatmentsPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [{ name: 'Home', href: `/${lang}` }, { name: 'Behandlungen' }];

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Section 1 - Hero Section with Milky White to Gray Background */}
      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-b from-gray-50 to-gray-100 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="mb-12">
            <div className="pt-8 md:pt-12 pb-4">
              <Breadcrumb items={breadcrumbPath} lang={lang} />
            </div>

            <div className="mt-8">
              {/* Brand Name */}
              <div className="flex items-center mb-6">
                <div className="w-8 h-px bg-gray-800 mr-4"></div>
                <span className="text-sm font-medium text-gray-800 tracking-wide">
                  BEHANDLUNGEN BEI BEST OF YOU
                </span>
              </div>
            </div>
          </div>

          {/* Two Column Hero Section */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Text Content Column - First on mobile, first on desktop */}
            <div className="w-full md:w-1/2 text-left h-full flex flex-col justify-center order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-6">
                Ihre Experten für ästhetische Behandlungen
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                Mit jahrelanger Erfahrung und modernster Technologie bieten wir Ihnen maßgeschneiderte Lösungen für Ihr individuelles Wohlbefinden.
              </p>
              <p className="text-lg text-gray-700">
                Entdecken Sie unsere umfassende Palette an Behandlungen, die von erfahrenen Ärzten mit höchster Präzision durchgeführt werden.
              </p>
            </div>

            {/* Image Column - Second on mobile, second on desktop */}
            <div className="w-full md:w-1/2 flex items-center justify-center order-1 md:order-2">
              <img
                src="/newAestheticsFrau.png"
                alt="Ästhetische Behandlungen"
                width={600}
                height={800}
                className="h-auto max-h-[70vh] w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section 2 - White Background */}
      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Brand Name */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-8 h-px bg-gray-800 mr-4"></div>
            <span className="text-sm font-medium text-gray-800 tracking-wide">
              BEST OF YOU
            </span>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-6">
              Warum ästhetische Behandlungen?
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg text-gray-700 mb-6">
                Ästhetische Behandlungen sind mehr als nur Schönheit. Sie sind ein Weg, Ihr Selbstvertrauen zu stärken und sich in Ihrer Haut wohlzufühlen. Mit modernsten Techniken und individueller Beratung helfen wir Ihnen, Ihr bestes Ich zu entdecken.
              </p>
              <p className="text-lg text-gray-700">
                Für Frauen und Männer gleichermaßen bieten wir maßgeschneiderte Lösungen, die natürliche Ergebnisse erzielen und Ihr Wohlbefinden steigern.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3 - Gold Gradient with Treatment Categories */}
      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Brand Name */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-8 h-px bg-gray-800 mr-4"></div>
            <span className="text-sm font-medium text-gray-800 tracking-wide">
              UNSERE LEISTUNGEN
            </span>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4">
              Unsere Behandlungsbereiche
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href={`/${lang}/behandlungen/botox`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-serif font-light text-gray-800 mb-3">Botox®</h3>
              <p className="text-gray-600 mb-4">
                Entdecken Sie unsere 14 Botox® Behandlungen.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">Behandlungen ansehen →</div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-serif font-light text-gray-800 mb-3">Hyaluron</h3>
              <p className="text-gray-600 mb-4">
                Entdecken Sie unsere 12 Hyaluron Behandlungen.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">Behandlungen ansehen →</div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/biostimulatoren`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-serif font-light text-gray-800 mb-3">
                Biostimulatoren
              </h3>
              <p className="text-lg text-gray-600 mb-4">
                Entdecken Sie unsere 6 Biostimulatoren Behandlungen.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">Behandlungen ansehen →</div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/anti-aging`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-serif font-light text-gray-800 mb-3">Anti-Aging</h3>
              <p className="text-gray-600 mb-4">
                Entdecken Sie unsere 7 Anti-Aging Behandlungen.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">Behandlungen ansehen →</div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/bodyshaping`}
              className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
            >
              <h3 className="text-2xl font-serif font-light text-gray-800 mb-3">
                Body Shaping
              </h3>
              <p className="text-gray-600 mb-4">
                Entdecken Sie unsere 3 Body Shaping Behandlungen.
              </p>
              <div className="text-sm text-[#C7B78B] font-medium">Behandlungen ansehen →</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
