import React from 'react';

interface ShieldProps {
  className?: string;
  variant?: 'schild_1' | 'schild_2';
}

export default function Shield({ className = '', variant = 'schild_1' }: ShieldProps) {
  const shieldSrc = variant === 'schild_1' ? '/logos/schild_1.svg' : '/logos/schild_2.svg';
  
  return (
    <img
      src={shieldSrc}
      alt={`Shield ${variant === 'schild_1' ? '1' : '2'}`}
      className={`w-auto h-auto ${className}`}
    />
  );
}
