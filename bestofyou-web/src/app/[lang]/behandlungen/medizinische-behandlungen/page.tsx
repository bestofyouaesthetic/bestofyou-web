import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import TreatmentCardsSection from '@/components/TreatmentCardsSection';

interface MedizinischeBehandlungenPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

// Page data for Medizinische Behandlungen overview
const medizinischeBehandlungenPageData = {
  pageHeader: {
    topText: 'BEST OF YOU',
    mainTitle: 'Medizinische Behandlungen',
  },
  introduction: {
    title: 'Botox® für medizinische Beschwerden – mehr als nur Ästhetik',
    description:
      'Botox® wird nicht nur in der ästhetischen Medizin eingesetzt, sondern auch zur erfolgreichen Behandlung verschiedener medizinischer Beschwerden. Bei Best of You Ästhetik behandeln unsere approbierten Ärzte Migräne, Zähneknirschen (Bruxismus) und Kiefergelenkbeschwerden mit modernsten medizinischen Methoden. Vereinbaren Sie eine unverbindliche Beratung.',
  },
  treatmentCategories: [
    {
      title: 'Botox® für medizinische Beschwerden',
      description:
        'Botox® ist eine bewährte medizinische Methode zur Behandlung verschiedener Beschwerden. Unsere approbierten Ärzte injizieren gezielt in die betroffenen Muskelgruppen, um Schmerzen zu lindern und die Lebensqualität zu verbessern.',
      cards: [
        {
          key: 'botox-migraene',
          name: 'Migräne Behandlung',
          description:
            'Behandlung chronischer Migräne mit Botox® zur Reduktion von Häufigkeit und Intensität der Attacken.',
          imageUrl: '/webp-gen/medizinische-behandlungen.webp',
          href: '/behandlungen/botox/migraenebehandlung',
        },
        {
          key: 'botox-zahneknirschen',
          name: 'Zähneknirschen (Bruxismus)',
          description:
            'Behandlung von Zähneknirschen und Kieferverspannungen durch gezielte Entspannung der Kaumuskulatur.',
          imageUrl: '/webp-gen/kiefer_2.webp',
          href: '/behandlungen/botox/zaehneknirschenbehandlung',
        },
        {
          key: 'botox-gesichtsverschmaelerung',
          name: 'Gesichtsverschmälerung / Kiefergelenkbeschwerden',
          description:
            'Behandlung des Masseter-Muskels zur Reduktion von Kiefergelenkbeschwerden und CMD-Symptomen.',
          imageUrl: '/webp-gen/downloaded/gesichtsverschmaelerung_2.webp',
          href: '/behandlungen/botox/gesichtsverschmaelerung',
        },
      ],
    },
  ],
};

export default async function MedizinischeBehandlungenPage({
  params,
}: MedizinischeBehandlungenPageProps) {
  const { lang } = await params;

  return (
    <>
      <GenericHeader
        topText={medizinischeBehandlungenPageData.pageHeader.topText}
        mainTitle={medizinischeBehandlungenPageData.pageHeader.mainTitle}
      />

      {/* Introduction Section */}
      <section className="bg-gray-50">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-serif font-light text-gray-800 mb-6">
              {medizinischeBehandlungenPageData.introduction.title}
            </h2>
            <p className="text-base lg:text-lg text-gray-700 leading-relaxed">
              {medizinischeBehandlungenPageData.introduction.description}
            </p>
          </div>
        </div>
      </section>

      {/* Treatment Categories */}
      {medizinischeBehandlungenPageData.treatmentCategories.map((category, index) => (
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
