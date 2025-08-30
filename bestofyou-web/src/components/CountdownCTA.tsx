import React from 'react';
import SimpleModal from './SimpleModal';
import ContactCTA from './ContactCTA';
import { Lang } from '@/types/translations';

interface CountdownCTAProps {
  lang: Lang;
  showCountdown?: boolean;
  className?: string;
  variant?: 'link' | 'button';
}

export default function CountdownCTA({ lang, showCountdown = false, className = '', variant = 'link' }: CountdownCTAProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  if (showCountdown) {
    // Countdown Mode - Show modal

    return (
      <>
        <button
          onClick={() => setIsModalOpen(true)}
          className={`text-gray-700 hover:text-[#C7B78B] font-light transition-colors cursor-pointer ${className}`}
          style={{ fontFamily: '"Nunito Sans", sans-serif' }}
        >
          Preise
        </button>

        <SimpleModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Preise"
          message="Unsere Preise werden ab September bekanntgegeben."
        />
      </>
    );
  }

  // Live Mode - Show normal ContactCTA
  return <ContactCTA lang={lang} className={className} variant={variant} />;
}
