import React from 'react';
import CTAButton from './CTAButton';

interface TeaserSectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
  buttonVariant?: 'primary' | 'secondary';
  className?: string;
  gradient?: boolean;
}

export default function TeaserSection({
  title,
  description,
  buttonText,
  buttonHref,
  buttonVariant = 'primary',
  className = '',
  gradient = false,
}: TeaserSectionProps) {
  const baseClasses = 'rounded-lg p-8 mb-8';
  const backgroundClasses = gradient
    ? 'bg-gradient-to-r from-[#C7B78B]/10 to-[#E8DCC0]/10 border border-[#C7B78B]/20'
    : 'bg-white border border-gray-200 shadow-sm';

  return (
    <section className={`container-content-y-8 bg-white ${className}`}>
      <div className="max-w-4xl mr-auto">
        <div className={`${baseClasses} ${backgroundClasses}`}>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">{title}</h2>
          <p className="text-lg text-gray-700 mb-6">{description}</p>
          <CTAButton href={buttonHref} variant={buttonVariant}>
            {buttonText}
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
