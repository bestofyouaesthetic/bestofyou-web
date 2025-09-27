import React from 'react';
import { TreatmentCard as TreatmentCardData } from '@/types/page-data';
import { Lang } from '@/types/translations';

interface TreatmentCardProps {
  card: TreatmentCardData;
  lang: Lang;
}

export default function TreatmentCard({ card, lang }: TreatmentCardProps) {
  return (
    <a
      href={`/${lang}${card.href}`}
      className="group block bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 active:scale-95 active:shadow-xl active:bg-gray-50 transition-all duration-300 ease-out flex flex-col h-full"
    >
      {/* Fixed height image container */}
      <div className="w-full aspect-square overflow-hidden bg-gray-100 flex items-center justify-center relative">
        <img
          src={card.imageUrl}
          alt={card.name}
          className="w-full h-full object-cover object-center scale-95 group-hover:scale-100 group-active:scale-100 transition-transform duration-300 ease-out"
        />
        {/* Overlay effect on hover and active */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300"></div>
      </div>
      {/* Content area with consistent padding and flex-grow */}
      <div className="p-6 flex flex-col flex-grow group-hover:bg-gray-50 group-active:bg-gray-50 transition-colors duration-300">
        <h3 className="text-xl font-medium text-gray-900 mb-2 group-hover:text-[#c7a97c] group-active:text-[#c7a97c] transition-colors duration-300">
          {card.name}
        </h3>
        <p className="text-gray-600 flex-grow group-hover:text-gray-700 group-active:text-gray-700 transition-colors duration-300">
          {card.description}
        </p>
        {/* Arrow indicator */}
        <div className="mt-4 flex items-center text-[#c7a97c] opacity-0 group-hover:opacity-100 group-active:opacity-100 transform translate-x-0 group-hover:translate-x-1 group-active:translate-x-1 transition-all duration-300">
          <span className="text-sm font-medium">Mehr erfahren</span>
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </a>
  );
}
