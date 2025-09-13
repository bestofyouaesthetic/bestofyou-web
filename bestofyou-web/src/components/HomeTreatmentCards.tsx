'use client';

import React from 'react';
import AnimatedSection from './AnimatedSection';
import { homeTreatmentCards } from '@/config/cms-models';
import { Lang } from '@/types/translations';

interface HomeTreatmentCardsProps {
  lang: Lang;
}

// Individual treatment card component
const TreatmentCard = ({
  card,
  index,
}: {
  card: (typeof homeTreatmentCards)[0];
  index: number;
}) => {
  return (
    <AnimatedSection
      key={card.key}
      animation="bounceDown"
      delay={100 * (index + 1)}
      immediate={false}
    >
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
        {/* Fixed height image container */}
        <div className="w-full aspect-square overflow-hidden bg-gray-100 flex items-center justify-center">
          <img
            src={card.imageUrl}
            alt={card.name}
            className="w-full h-full object-cover object-center scale-95"
          />
        </div>
        {/* Content area with consistent padding and flex-grow */}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-medium text-gray-900 mb-2">{card.name}</h3>
          <p className="text-gray-600 flex-grow">{card.description}</p>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default function HomeTreatmentCards({ lang }: HomeTreatmentCardsProps) {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light text-gray-900 mb-4">Unsere Behandlungsbereiche</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Entdecken Sie unsere spezialisierten Behandlungsbereiche für natürliche, strahlende
            Ergebnisse
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {homeTreatmentCards.map((card, index) => (
            <TreatmentCard key={card.key} card={card} index={index} />
          ))}
        </div>

        {/* Consultation text and CTA button below all cards */}
        <div className="text-center mt-12">
          <h3 className="text-xl font-medium text-gray-900 mb-4">Persönliche Beratung</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Haben Sie Fragen zu unseren Behandlungen? Wir beraten Sie gerne persönlich und
            individuell.
          </p>
          <a
            href={`/${lang}/kontakt?source=home`}
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            Beratung anfragen
          </a>
        </div>
      </div>
    </div>
  );
}
