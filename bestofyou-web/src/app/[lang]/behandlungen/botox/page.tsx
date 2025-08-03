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
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
          {/* Header Section */}
          <div>
            <div className="pt-8 md:pt-12 pb-4">
              <Breadcrumb items={breadcrumbPath} lang={lang} />
            </div>
          </div>

          {/* Hero Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[70vh]">
            {/* Left Section - Text Content */}
            <div className="space-y-8">
              {/* Golden Line and Category */}
              <div className="flex items-center mb-6">
                <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
                <span className="text-sm font-medium text-[#C7B78B] tracking-wide uppercase">
                  BOTOX®-BEHANDLUNG IN BONN
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-4">
                <h1
                  className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-gray-800 leading-tight"
                >
                  Faltenfreie und
                  <br />
                  straffe Haut mit
                  <br />
                  <span className="text-[#C7B78B]">Botox®</span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-xl text-gray-700 max-w-2xl leading-relaxed">
                Entdecken Sie die transformative Kraft von Botox® für ein jugendliches, 
                faltenfreies Aussehen. Unsere erfahrenen Ärzte bieten maßgeschneiderte 
                Behandlungen für natürliche, strahlende Ergebnisse.
              </p>

              {/* CTA Button */}
              <div className="pt-4">
                <Link
                  href={`/${lang}/termin-buchen`}
                  className="inline-flex items-center px-8 py-4 bg-[#C7B78B] text-white font-medium rounded-lg hover:bg-[#B8A87A] transition-colors duration-200"
                >
                  Termin buchen
                  <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
                    <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0-2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
                    <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right Section - Image */}
            <div className="relative">
              <img
                src="/botox_lp.png"
                alt="Botox Behandlung - Faltenfreie und straffe Haut"
                className="w-full h-auto object-cover rounded-lg shadow-2xl"
                style={{ maxHeight: '80vh' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Grid Section */}
      <section className="py-16 bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32]">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-4">
              Unsere Botox® Behandlungen
            </h2>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Entdecken Sie unser umfassendes Angebot an Botox® Behandlungen für ein jugendliches Aussehen.
            </p>
          </div>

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
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
