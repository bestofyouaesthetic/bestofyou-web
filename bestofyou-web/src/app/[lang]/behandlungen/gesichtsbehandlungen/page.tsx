import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TreatmentCardsSection from '@/components/TreatmentCardsSection';

interface GesichtsbehandlungenPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

// Page data for Gesichtsbehandlungen overview
const gesichtsbehandlungenPageData = {
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Gesichtsbehandlungen',
  },
  introduction: {
    title: 'Harmonische medizinische Gesichtsverjüngung und -formung',
    description:
      'Der erste Eindruck ist entscheidend. Unser Gesicht ist oft der erste Blickfang für andere Menschen. Ein harmonisches Gesicht mit definierten Konturen, natürlich geformten Lippen und ausgewogenen Proportionen entspricht dem heutigen Schönheitsideal. Unsere approbierten Ärzte bieten Ihnen eine unverbindliche Beratung für individuelle medizinische Behandlungen.',
  },
  treatmentCategories: [
    {
      title: 'Hyaluron Behandlungen',
      description:
        'Hyaluronsäure ermöglicht natürliche Gesichtsformung, Volumenaufbau und Konturdefinition für harmonische Proportionen. Unsere approbierten Ärzte führen diese medizinischen Behandlungen mit höchster Präzision durch.',
      cards: [
        {
          key: 'hyaluron-lippen',
          name: 'Lippen aufspritzen',
          description:
            'Natürliche Lippenvergrößerung und -formung für ein volleres, definiertes Lächeln.',
          imageUrl: '/webp-gen/downloaded/lippenaufspritzen_2.webp',
          href: '/behandlungen/hyaluron/lippenaufspritzen',
        },
        {
          key: 'hyaluron-wangenaufbau',
          name: 'Wangenaufbau',
          description: 'Volumenaufbau in den Wangen für jugendliche, pralle Gesichtskonturen.',
          imageUrl: '/webp-gen/downloaded/wangenaufbau_2.webp',
          href: '/behandlungen/hyaluron/wangenaufbau',
        },
        {
          key: 'hyaluron-kinnaufbau',
          name: 'Kinnaufbau',
          description: 'Kinnformung und -vergrößerung für ein definiertes, harmonisches Profil.',
          imageUrl: '/webp-gen/downloaded/kinnaufbau_2.webp',
          href: '/behandlungen/hyaluron/kinnaufbau',
        },
        {
          key: 'hyaluron-jawline',
          name: 'Jawline Contouring',
          description: 'Definierung der Kieferlinie für scharfe, attraktive Gesichtskonturen.',
          imageUrl: '/webp-gen/downloaded/jawlinecontouring_2.webp',
          href: '/behandlungen/hyaluron/jawlinecontouring',
        },
        {
          key: 'hyaluron-nasenkorrektur',
          name: 'Nasenkorrektur',
          description:
            'Korrektur der Nasenform ohne Operation für ein harmonisches Gesichtsprofil.',
          imageUrl: '/webp-gen/downloaded/nasenkorrektur_2.webp',
          href: '/behandlungen/hyaluron/nasenkorrektur',
        },
        {
          key: 'hyaluron-vlift',
          name: 'V-Lift – Facelifting ohne OP',
          description:
            'Natürliches Facelifting durch gezielte Hyaluron-Injektionen für straffe Konturen.',
          imageUrl: '/webp-gen/downloaded/vlift_2.webp',
          href: '/behandlungen/hyaluron/vlift',
        },
      ],
    },
    {
      title: 'Anti Aging Behandlungen',
      description:
        'Moderne medizinische Anti-Aging-Behandlungen für natürliche Hautverjüngung, Straffung und Regeneration. Unsere approbierten Ärzte beraten Sie gerne unverbindlich über die passenden medizinischen Verfahren.',
      cards: [
        {
          key: 'anti-aging-prp',
          name: 'PRP-Behandlung',
          description: 'Platelet Rich Plasma für natürliche Hautregeneration und Verjüngung.',
          imageUrl: '/webp-gen/downloaded/prpbehandlungantiaging_2.webp',
          href: '/behandlungen/anti-aging/prpbehandlungantiaging',
        },
        {
          key: 'anti-aging-mesotherapie',
          name: 'Mesotherapie',
          description:
            'Intensive Hautpflege durch gezielte Injektionen von Nährstoffen und Wirkstoffen.',
          imageUrl: '/webp-gen/downloaded/mesotherapie_2.webp',
          href: '/behandlungen/anti-aging/mesotherapie',
        },
        {
          key: 'anti-aging-halsstraffung',
          name: 'Halsstraffung',
          description:
            'Behandlung von Halsfalten und -straffung für einen jugendlichen Halsbereich.',
          imageUrl: '/webp-gen/downloaded/halsstraffung_2.webp',
          href: '/behandlungen/anti-aging/halsstraffung',
        },
        {
          key: 'anti-aging-dekollete',
          name: 'Dekolletéverjüngung',
          description: 'Verjüngung des Dekolletés für ein jugendliches, gepflegtes Aussehen.',
          imageUrl: '/webp-gen/downloaded/dekolleteverjuengung_2.webp',
          href: '/behandlungen/anti-aging/dekolleteverjuengung',
        },
        {
          key: 'anti-aging-handverjuengung',
          name: 'Handverjüngung',
          description: 'Verjüngung der Hände für ein harmonisches Gesamtbild.',
          imageUrl: '/webp-gen/downloaded/handverjuengung_2.webp',
          href: '/behandlungen/anti-aging/handverjuengung',
        },
        {
          key: 'anti-aging-fadenlifting',
          name: 'Fadenlifting',
          description: 'Natürliche Gesichtsstraffung durch resorbierbare Fäden ohne Operation.',
          imageUrl: '/webp-gen/downloaded/fadenlifting_2.webp',
          href: '/behandlungen/anti-aging/fadenlifting',
        },
      ],
    },
  ],
};

export default async function GesichtsbehandlungenPage({ params }: GesichtsbehandlungenPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader
        topText={gesichtsbehandlungenPageData.pageHeader.topText}
        mainTitle={gesichtsbehandlungenPageData.pageHeader.mainTitle}
      />

      {/* Introduction Section */}
      <section className="bg-gray-50">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-light text-gray-800 mb-6">
              {gesichtsbehandlungenPageData.introduction.title}
            </h2>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
              {gesichtsbehandlungenPageData.introduction.description}
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Categories */}
      {gesichtsbehandlungenPageData.treatmentCategories.map((category, index) => (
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
