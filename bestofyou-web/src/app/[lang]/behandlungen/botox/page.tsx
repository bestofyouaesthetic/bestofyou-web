import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from '@/components/Breadcrumb';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function botoxPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'botox' },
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
                <span className="text-sm font-medium text-gray-800 tracking-wide">BOTOX®</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2 mb-8">
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800"
                  style={{ lineHeight: '1.3' }}
                >
                  Botox®
                  <br />
                  Behandlungen
                </h1>
              </div>

              <p className="text-lg text-gray-700 max-w-3xl">
                Entdecken Sie unser umfassendes Angebot an Botox® Behandlungen.
              </p>
            </div>
          </div>

          {/* Gold Gradient Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link
                  href={`/${lang}/behandlungen/botox/augenbrauenlifting`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Augenbrauenlifting
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Augenbrauenlifting Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/bunnylines`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Bunny Lines</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Bunny Lines Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/gesichtsverschmaelerung`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Gesichtsverschmaelerung
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Gesichtsverschmälerung Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/gummysmile`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Gummy Smile</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Gummy Smile Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/kraehenfuesse`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Kraehenfuesse
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Krähenfüße Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/lipflip`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Lip Flip</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Lip Flip Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/microbotox`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Micro Botox®
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Micro Botox® Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/migraenebehandlung`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Migraene Behandlung
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Migräne Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/mundwinkelanheben`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Mundwinkel Anheben
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Mundwinkel Anheben Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/nasenspitzeanheben`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Nasenspitze Anheben
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Nasenspitze Anheben Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/schwitzenbehandlung`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Schwitzen Behandlung
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Schwitzen Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/stirnfalten`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Stirnfalten</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Stirnfalten Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/zaehneknirschenbehandlung`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Zaehneknirschen Behandlung
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Zähneknirschen Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/botox/zornesfalte`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Zornesfalte</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Zornesfalte Behandlung und ihre Vorteile.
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
