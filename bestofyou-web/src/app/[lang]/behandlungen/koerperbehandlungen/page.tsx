import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TreatmentCardsSection from '@/components/TreatmentCardsSection';

interface KoerperbehandlungenPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

// Page data for Körperbehandlungen overview
const koerperbehandlungenPageData = {
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Körperbehandlungen',
  },
  introduction: {
    title: 'Professionelle medizinische Körperbehandlungen für Ihr Wohlbefinden',
    description:
      'Jeder kennt Problemzonen am Körper. Kleine Fettansammlungen und nachlassende Hautspannung können zu einer emotionalen Belastung werden, wenn Betroffene sich nicht mehr wohl in ihrer Haut fühlen und an Selbstvertrauen verlieren. Besonders belastend kann auch übermäßiges Schwitzen sein. Unsere approbierten Ärzte bieten Ihnen unverbindliche Beratung für individuelle medizinische Lösungen.',
  },
  treatmentCategories: [
    {
      title: 'Bodyshaping Behandlungen',
      description:
        'Moderne medizinische Bodyshaping-Verfahren für gezielte Fettreduktion und Körperformung. Unsere approbierten Ärzte führen diese Behandlungen mit höchster Präzision durch.',
      cards: [
        {
          key: 'bodyshaping-lipolyse',
          name: 'Lipolyse (Fett-weg-Spritze)',
          description:
            'Effektive Fettreduktion durch gezielte Injektionen für eine natürliche Körperformung.',
          imageUrl: '/webp-gen/downloaded/lipolyse_2.webp',
          href: '/behandlungen/bodyshaping/lipolyse',
        },
        {
          key: 'bodyshaping-abnehmespritze',
          name: 'Abnehmespritze',
          description: 'Professionelle Abnehmspritze für gezielte Fettreduktion und Körperformung.',
          imageUrl: '/webp-gen/downloaded/abnehmespritze_2.webp',
          href: '/behandlungen/bodyshaping/abnehmespritze',
        },
        {
          key: 'bodyshaping-sculptra',
          name: 'Sculptra® Body',
          description:
            'Biostimulator für natürliche Körperstraffung und -formung durch Kollagenstimulation.',
          imageUrl: '/webp-gen/downloaded/abnehmespritze_2.webp',
          href: '/behandlungen/bodyshaping/sculptrabody',
        },
      ],
    },
    {
      title: 'Botox® für den Körper',
      description:
        'Botox® wird nicht nur im Gesicht eingesetzt. Unsere approbierten Ärzte behandeln auch körperliche Beschwerden wie übermäßiges Schwitzen mit bewährten medizinischen Methoden.',
      cards: [
        {
          key: 'botox-schwitzen',
          name: 'Schwitzen Behandlung',
          description:
            'Behandlung von übermäßigem Schwitzen (Hyperhidrose) für mehr Lebensqualität und Selbstvertrauen.',
          imageUrl: '/webp-gen/downloaded/schwitzenbehandlung_2.webp',
          href: '/behandlungen/botox/schwitzenbehandlung',
        },
      ],
    },
  ],
};

export default async function KoerperbehandlungenPage({ params }: KoerperbehandlungenPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader
        topText={koerperbehandlungenPageData.pageHeader.topText}
        mainTitle={koerperbehandlungenPageData.pageHeader.mainTitle}
      />

      {/* Introduction Section */}
      <section className="bg-gray-50">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-light text-gray-800 mb-6">
              {koerperbehandlungenPageData.introduction.title}
            </h2>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
              {koerperbehandlungenPageData.introduction.description}
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Categories */}
      {koerperbehandlungenPageData.treatmentCategories.map((category, index) => (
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
