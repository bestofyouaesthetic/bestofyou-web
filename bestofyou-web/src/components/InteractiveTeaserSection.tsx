'use client';
import React, { useState } from 'react';
import { Lang } from '@/types/translations';
import ActionButton from './ActionButton';
import VipSubscribeForm from './VipSubscribeForm';
import ContactForm from './ContactForm';

interface InteractiveTeaserSectionProps {
  lang: Lang;
  type: 'vip' | 'contact';
  title: string;
  description: string;
  buttonText: string;
  hideButtonText: string;
  buttonVariant?: 'primary' | 'secondary';
  gradient?: boolean;
  className?: string;
  sourcePath?: string;
}

export default function InteractiveTeaserSection({
  lang,
  type,
  title,
  description,
  buttonText,
  hideButtonText,
  buttonVariant = 'primary',
  gradient = false,
  className = '',
  sourcePath,
}: InteractiveTeaserSectionProps) {
  const [showForm, setShowForm] = useState(false);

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

          <ActionButton
            onClick={() => setShowForm(!showForm)}
            variant={buttonVariant}
            icon={showForm ? 'up' : 'down'}
          >
            {showForm ? hideButtonText : buttonText}
          </ActionButton>

          <div
            className={`overflow-hidden transition-all duration-500 ease-in-out ${
              showForm ? 'max-h-[2000px] opacity-100 mt-6' : 'max-h-0 opacity-0 mt-0'
            }`}
          >
            <div
              className={`transform transition-transform duration-500 ease-in-out ${
                showForm ? 'translate-y-0' : '-translate-y-4'
              }`}
            >
              {type === 'vip' ? (
                <VipSubscribeForm lang={lang} sourcePath={sourcePath} />
              ) : (
                <ContactForm lang={lang} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
