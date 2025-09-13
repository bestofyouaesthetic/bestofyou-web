'use client';

import React, { useState } from 'react';
import AnimatedSection from './AnimatedSection';
import { homeTreatmentCards } from '@/config/cms-models';
import { Lang } from '@/types/translations';

// Function to get category-specific fallback icon
const getCategoryIcon = (categoryKey: string) => {
  switch (categoryKey) {
    case 'botox':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      );
    case 'hyaluron':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
          />
        </svg>
      );
    case 'antiAging':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
          />
        </svg>
      );
    case 'biostimulatoren':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      );
    case 'bodyshaping':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      );
    case 'personalBeratung':
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      );
    default:
      return (
        <svg
          className="w-16 h-16 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      );
  }
};

interface HomeTreatmentCardsProps {
  lang: Lang;
}

// Individual treatment card component with fallback handling
const TreatmentCard = ({
  card,
  lang,
  index,
}: {
  card: (typeof homeTreatmentCards)[0];
  lang: Lang;
  index: number;
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Add timeout to prevent infinite loading
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      if (imageLoading) {
        console.log('Image loading timeout for:', card.imageUrl);
        setImageLoading(false);
        setImageError(true);
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timeout);
  }, [imageLoading, card.imageUrl]);

  return (
    <AnimatedSection
      key={card.key}
      animation="bounceDown"
      delay={100 * (index + 1)}
      immediate={false}
    >
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
        {/* Fixed height image container */}
        <div className="w-full h-48 overflow-hidden bg-gray-100 flex items-center justify-center relative">
          {!imageError ? (
            <>
              <img
                src={card.imageUrl}
                alt={card.name}
                className="w-full h-full object-cover"
                onError={() => {
                  console.log('Image failed to load:', card.imageUrl);
                  setImageError(true);
                  setImageLoading(false);
                }}
                onLoad={() => {
                  console.log('Image loaded successfully:', card.imageUrl);
                  setImageLoading(false);
                  setImageError(false);
                }}
              />
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-600"></div>
                </div>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              {getCategoryIcon(card.key)}
              <span className="text-sm mt-2 text-gray-500">{card.name}</span>
            </div>
          )}
        </div>
        {/* Content area with consistent padding and flex-grow */}
        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-medium text-gray-900 mb-2">{card.name}</h3>
          <p className="text-gray-600 mb-4 flex-grow">{card.description}</p>
          <a
            href={`/${lang}/kontakt?source=home&treatment=${card.key}`}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
          >
            Beratung anfragen
          </a>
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
            <TreatmentCard key={card.key} card={card} lang={lang} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
