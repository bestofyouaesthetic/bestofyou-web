import React from 'react';
import { TreatmentCard as TreatmentCardData } from '@/types/page-data';
import { Lang } from '@/types/translations';
import SectionHeader from './SectionHeader';
import TreatmentCard from './TreatmentCard';

interface TreatmentCardsSectionProps {
  title: string;
  description: string;
  cards: TreatmentCardData[];
  lang: Lang;
}

export default function TreatmentCardsSection({
  title,
  description,
  cards,
  lang,
}: TreatmentCardsSectionProps) {
  return (
    <>
      <SectionHeader title={title} description={description} />

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <TreatmentCard key={index} card={card} lang={lang} />
        ))}
      </div>
    </>
  );
}
