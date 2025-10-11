import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TreatmentCardsSection from '@/components/TreatmentCardsSection';

interface FaltenbehandlungenPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

// Page data for Faltenbehandlungen overview
const faltenbehandlungenPageData = {
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Faltenbehandlungen',
  },
  introduction: {
    title: 'Moderne medizinische Faltenbehandlungen für natürliche Verjüngung',
    description:
      'Unsere Haut durchläuft im Laufe des Lebens natürliche Veränderungen. Mit zunehmendem Alter entstehen Falten durch Gesichtsmimik, nachlassende Hautfeuchtigkeit oder äußere Umwelteinflüsse. Bei Best of You Ästhetik behandeln unsere approbierten Ärzte Gesichtsfalten wie Zornesfalten, Krähenfüße, Stirnfalten und Augenringe mit modernsten medizinischen Methoden. Vereinbaren Sie eine unverbindliche Beratung.',
  },
  treatmentCategories: [
    {
      title: 'Botox® Behandlungen',
      description:
        'Botox® ist eine bewährte medizinische Methode zur Behandlung von Mimikfalten. Unsere approbierten Ärzte behandeln gezielt die Muskulatur mit Botox® und reduzieren so die Bildung von Falten.',
      cards: [
        {
          key: 'botox-stirnfalten',
          name: 'Stirnfalten',
          description:
            'Entspannung der Stirnmuskulatur für eine glatte, entspannte Stirn ohne Mimikfalten.',
          imageUrl: '/webp-gen/stirnfalten_1.webp',
          href: '/behandlungen/botox/stirnfalten',
        },
        {
          key: 'botox-zornesfalten',
          name: 'Zornesfalte',
          description:
            'Behandlung der Zornesfalte zwischen den Augenbrauen für einen entspannteren Gesichtsausdruck.',
          imageUrl: '/webp-gen/zornesfalte_2.webp',
          href: '/behandlungen/botox/zornesfalte',
        },
        {
          key: 'botox-kraehenfuesse',
          name: 'Krähenfüße',
          description:
            'Sanfte Behandlung der Lachfalten um die Augen für einen frischen, jugendlichen Ausdruck.',
          imageUrl: '/webp-gen/kraehenfuesse_1.webp',
          href: '/behandlungen/botox/kraehenfuesse',
        },
      ],
    },
    {
      title: 'Hyaluron Behandlungen',
      description:
        'Hyaluronsäure kommt natürlicherweise in unserem Körper vor und füllt Falten auf natürliche Weise auf. Sie sorgt für Volumen und Struktur im Gesicht. Unsere approbierten Ärzte führen diese ästhetischen Behandlungen mit höchster Präzision durch.',
      cards: [
        {
          key: 'hyaluron-marionettenfalten',
          name: 'Marionettenfalten',
          description: 'Aufpolsterung der Mundwinkel für ein jugendliches, harmonisches Lächeln.',
          imageUrl: '/webp-gen/downloaded/marionettenfalten_2.webp',
          href: '/behandlungen/hyaluron/marionettenfalten',
        },
        {
          key: 'hyaluron-mundfalten',
          name: 'Mundfalten/Raucherfalten',
          description: 'Behandlung von Mundfalten und Raucherfalten für glatte, weiche Lippen.',
          imageUrl: '/webp-gen/mundfalten_1.webp',
          href: '/behandlungen/hyaluron/mundfalten',
        },
        {
          key: 'hyaluron-nasolabialfalte',
          name: 'Nasolabialfalte',
          description: 'Aufpolsterung der Nasolabialfalte für ein harmonisches Gesichtsprofil.',
          imageUrl: '/webp-gen/downloaded/nasolabialfalte_2.webp',
          href: '/behandlungen/hyaluron/nasolabialfalte',
        },
      ],
    },
    {
      title: 'Biostimulatoren & Skinbooster',
      description:
        'Moderne medizinische Biostimulatoren regen die körpereigene Kollagenproduktion an und sorgen für langfristige Hautverjüngung. Unsere approbierten Ärzte beraten Sie gerne unverbindlich.',
      cards: [
        {
          key: 'biostimulatoren-profhilo',
          name: 'Profhilo®',
          description: 'Revolutionärer Biostimulator für natürliche Hautverjüngung und -straffung.',
          imageUrl: '/webp-gen/downloaded/profhilo_2.webp',
          href: '/behandlungen/biostimulatoren/profhilo',
        },
        {
          key: 'biostimulatoren-radiesse',
          name: 'Radiesse®',
          description:
            'Biostimulator für sofortige und langfristige Hautverjüngung durch Kollagenstimulation.',
          imageUrl: '/webp-gen/downloaded/radiesse_2.webp',
          href: '/behandlungen/biostimulatoren/radiesse',
        },
        {
          key: 'biostimulatoren-sculptra',
          name: 'Sculptra®',
          description:
            'Biostimulator für natürliche Gesichtsverjüngung durch körpereigene Kollagenproduktion.',
          imageUrl: '/webp-gen/downloaded/sculptra_2.webp',
          href: '/behandlungen/biostimulatoren/sculptra',
        },
      ],
    },
  ],
};

export default async function FaltenbehandlungenPage({ params }: FaltenbehandlungenPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader
        topText={faltenbehandlungenPageData.pageHeader.topText}
        mainTitle={faltenbehandlungenPageData.pageHeader.mainTitle}
      />

      {/* Introduction Section */}
      <section className="bg-gray-50">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-light text-gray-800 mb-6">
              {faltenbehandlungenPageData.introduction.title}
            </h2>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
              {faltenbehandlungenPageData.introduction.description}
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Categories */}
      {faltenbehandlungenPageData.treatmentCategories.map((category, index) => (
        <section key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
          <div className="container-content-y-8">
            <TreatmentCardsSection
              title={category.title}
              description={category.description}
              cards={category.cards}
              lang={lang || 'de'}
            />
          </div>
        </section>
      ))}
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
