import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function botoxPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <HeroSection 
        image={{
          src: "/botox_3_tr_cropped_square.png",
          alt: "Botox Behandlung - Faltenfreie und straffe Haut"
        }}
        category="BOTOX®"
        title={
          <>
            Faltenfreie und
            <br />
            straffe Haut mit
            <br />
            <span className="text-[#C7B78B]">Botox®</span>
          </>
        }
        description="Entdecken Sie die transformative Kraft von Botox® für ein jugendliches, faltenfreies Aussehen. Unsere erfahrenen Ärzte bieten maßgeschneiderte Behandlungen für natürliche, strahlende Ergebnisse."
        lang={lang}
        ctaHref={`/${lang}/termin-buchen`}
        ctaText="Termin buchen"
        icon="CALENDAR"
      />

      {/* Treatments Grid Section */}
      <section className="py-16 bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32]">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-white mb-4">
              Unsere Botox® Behandlungen
            </h2>
            <p className="text-white/90 text-lg max-w-3xl mx-auto">
              Entdecken Sie unser umfassendes Angebot an Botox® Behandlungen für ein jugendliches
              Aussehen.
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
              <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Kraehenfuesse</h3>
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
              <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Micro Botox®</h3>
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
