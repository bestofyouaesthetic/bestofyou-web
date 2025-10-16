'use client';

import React, { useState } from 'react';
import { type PricingCategory } from '@/data/pricing';

interface PricingAccordionProps {
  categories: PricingCategory[];
}

function PricingTable({
  category,
  isExpanded,
  onToggle,
}: {
  category: PricingCategory;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full bg-gray-50 px-6 py-4 border-b border-gray-200 text-left hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 flex-1">
            <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
            {category.link && (
              <a
                href={category.link}
                onClick={e => e.stopPropagation()}
                className="flex-shrink-0 text-gray-400 hover:text-[#c7a97c] transition-colors"
                title="Zur Kategorie-Übersicht"
                aria-label={`Zur Übersicht: ${category.title}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
          </div>
          <svg
            className={`w-5 h-5 text-gray-600 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
        <p className="text-gray-600 text-sm mt-1">{category.description}</p>
      </button>
      <div
        className={`transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="divide-y divide-gray-200">
          {category.treatments.map((treatment, index) => (
            <div
              key={index}
              className="px-6 py-4 flex justify-between items-center hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <div>
                  <h4 className="font-medium text-gray-900">{treatment.name}</h4>
                  {treatment.description && (
                    <p className="text-sm text-gray-600 mt-1">{treatment.description}</p>
                  )}
                </div>
                {treatment.link && (
                  <a
                    href={treatment.link}
                    className="flex-shrink-0 text-gray-400 hover:text-[#c7a97c] transition-colors"
                    title="Mehr Informationen"
                    aria-label={`Mehr Informationen zu ${treatment.name}`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                )}
              </div>
              <div className="text-right">
                <span className="text-lg font-semibold text-[#c7a97c]">{treatment.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function PricingAccordion({ categories }: PricingAccordionProps) {
  // Initialize with first category expanded
  const [expandedCategories, setExpandedCategories] = useState<Set<number>>(new Set([0]));

  const toggleCategory = (index: number) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  return (
    <div className="space-y-3">
      {categories.map((category, index) => (
        <PricingTable
          key={index}
          category={category}
          isExpanded={expandedCategories.has(index)}
          onToggle={() => toggleCategory(index)}
        />
      ))}
    </div>
  );
}
