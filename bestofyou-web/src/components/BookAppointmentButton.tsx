'use client';

import React from 'react';
import SimpleModal from './SimpleModal';

interface BookAppointmentButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'footer';
  fullWidth?: boolean;
  onMenuClose?: () => void;
}

export default function BookAppointmentButton({
  className = '',
  variant = 'primary',
  fullWidth = false,
  onMenuClose,
}: BookAppointmentButtonProps) {
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  // Base styles for all variants
  const baseStyles = `flex items-center justify-center font-medium transition-colors ${fullWidth ? 'w-full' : ''} ${className}`;

  // Variant-specific styles
  const variantStyles = {
    primary: 'bg-[#c7a97c] text-white px-6 py-3 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32]',
    secondary:
      'bg-[#2C2C2C] border border-[#C7B78B] text-[#C7B78B] px-6 py-3 rounded-lg hover:bg-[#C7B78B] hover:text-[#2C2C2C]',
    footer:
      'bg-[#2C2C2C] border border-[#C7B78B] text-[#C7B78B] px-6 py-3 rounded-lg hover:bg-[#C7B78B] hover:text-[#2C2C2C]',
  };

  const commonStyles = `${baseStyles} ${variantStyles[variant]}`;
  const fontStyle = { fontFamily: '"Nunito Sans", sans-serif' };

  const handleClick = () => {
    setIsModalOpen(true);
    // Close mobile menu if onMenuClose is provided
    if (onMenuClose) {
      onMenuClose();
    }
  };

  return (
    <>
      <button onClick={handleClick} className={commonStyles} style={fontStyle}>
        <span className="flex items-center justify-center">
          TERMIN BUCHEN
          <svg className="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 64 64">
            <path d="M8.5,63.5c-4.5,0-8.1-3.7-8.1-8.1V14.3c0-4.5,3.6-8.1,8.1-8.1h9.5V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h18.9V2.5c0-1.3,1-2.3,2.3-2.3c1.3,0,2.3,1,2.3,2.3v3.6h9.5c3.3,0,6.2,2,7.5,5c0.4,1,0.6,2.1,0.6,3.2v41.1c0,4.5-3.7,8.1-8.1,8.1H8.5z M4.9,55.3c0,2,1.6,3.6,3.6,3.6h47c2,0,3.6-1.6,3.6-3.6v-30H4.9V55.3z M59,20.8v-6.5c0-2-1.6-3.6-3.6-3.6H46v3.6c0,1.3-1,2.3-2.3,2.3s-2.3-1-2.3-2.3v-3.6H22.5v3.6c0,1.3-1,2.3-2.3,2.3c-1.3,0,2.3-1-2.3-2.3v-3.6H8.5c-2,0-3.6,1.6-3.6,3.6v6.5H59z" />
            <path d="M28.9,49c-0.6,0-1.2-0.2-1.6-0.7l-9.1-9.1c-0.8-0.9-0.8-2.2,0-3.1c0.4-0.5,1.1-0.8,1.8-0.8c0.6,0,1.1,0.2,1.5,0.6l7.5,7.5l13.6-13.6c0.5-0.4,1-0.6,1.6-0.6s1.1,0.2,1.5,0.6c0.5,0.4,0.7,1,0.8,1.6c0,0.6-0.2,1.2-0.6,1.7L30.5,48.3C30.1,48.8,29.5,49,28.9,49z" />
          </svg>
        </span>
      </button>

      <SimpleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Frühbucher-Rabatt sichern"
        message={
          <>
            <p>Terminbuchungen werden bald verfügbar sein.</p>
            <p className="mt-4">
              💎 Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%! Melden Sie sich
              für unsere VIP-Liste an und sichern Sie sich Ihren Rabatt für die erste Behandlung.
            </p>
          </>
        }
        linkText="Jetzt VIP-Liste anmelden"
        linkUrl="#vip-form"
      />
    </>
  );
}
