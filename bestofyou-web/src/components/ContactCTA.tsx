import React from 'react';
import { Lang } from '@/types/translations';

interface ContactCTAProps {
  lang: Lang;
  className?: string;
  variant?: 'link' | 'button';
}

export default function ContactCTA({ lang, className = '', variant = 'link' }: ContactCTAProps) {
  if (variant === 'button') {
    return (
      <button
        className={`text-gray-700 hover:text-[#C7B78B] font-light transition-colors cursor-pointer ${className}`}
        style={{ fontFamily: '"Nunito Sans", sans-serif' }}
      >
        Preise
      </button>
    );
  }

  // Default link variant
  return (
    <a
      href={`/${lang}/preise`}
      className={`text-gray-700 hover:text-[#C7B78B] font-light transition-colors ${className}`}
      style={{ fontFamily: '"Nunito Sans", sans-serif' }}
    >
      Preise
    </a>
  );
}
