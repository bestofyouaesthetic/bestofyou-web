import React from 'react';
import CTAButton from './CTAButton';

interface TeaserSectionProps {
  title: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  buttonVariant?: 'primary' | 'secondary';
  className?: string;
  gradient?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

export default function TeaserSection({
  title,
  description,
  buttonText,
  buttonHref,
  buttonVariant = 'primary',
  className = '',
  gradient = false,
  onClick,
  children,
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
          {onClick ? (
            <button
              onClick={onClick}
              className={`flex items-center justify-center font-medium transition-colors ${
                buttonVariant === 'primary'
                  ? 'bg-[#c7a97c] text-white px-6 py-3 rounded-lg hover:bg-[#E8DCC0] hover:text-[#7A4D32]'
                  : 'bg-[#2C2C2C] border border-[#C7B78B] text-[#C7B78B] px-6 py-3 rounded-lg hover:bg-[#C7B78B] hover:text-[#2C2C2C]'
              }`}
              style={{ fontFamily: '"Nunito Sans", sans-serif' }}
            >
              {buttonText}
            </button>
          ) : (
            <CTAButton href={buttonHref || '#'} variant={buttonVariant}>
              {buttonText}
            </CTAButton>
          )}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}
