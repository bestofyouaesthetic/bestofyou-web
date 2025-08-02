import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from '@/components/Breadcrumb';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function biostimulatorenPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'biostimulatoren' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <div className="flex-1 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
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
                  BIOSTIMULATOREN
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2 mb-8">
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800"
                  style={{ lineHeight: '1.3' }}
                >
                  Biostimulatoren
                  <br />
                  Behandlungen
                </h1>
              </div>

              <p className="text-lg text-gray-700 max-w-3xl">
                Entdecken Sie unser umfassendes Angebot an Biostimulatoren Behandlungen.
              </p>
            </div>
          </div>

          {/* Gold Gradient Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/polynukleotide`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Polynukleotide
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Polynukleotide Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/profhilo`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Profhilo®</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Profhilo® Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/prpbehandlung`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Prp Behandlung
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die PRP Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/radiesse`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Radiesse®</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Radiesse® Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/sculptra`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Sculptra®</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Sculptra® Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/biostimulatoren/skinbooster`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Skinbooster</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Skinbooster Behandlung und ihre Vorteile.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
