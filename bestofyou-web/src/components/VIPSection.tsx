import React from 'react';
import { Lang } from '@/types/translations';

interface VIPSectionProps {
  title: string;
  subtitle: string;
  description: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton: {
    text: string;
    href: string;
  };
  lang: Lang;
}

export default function VIPSection({
  title,
  subtitle,
  description,
  primaryButton,
  secondaryButton,
  lang,
}: VIPSectionProps) {
  return (
    <section className="relative border-0 outline-none bg-gradient-to-br from-[#c7a97c] to-[#a6916b] w-full">
      <div className="container-content-y-8">
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4">
                <span className="text-3xl">💎</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif font-light text-white">{title}</h2>
            </div>

            <p className="text-xl md:text-2xl text-white/90 mb-6 font-medium">{subtitle}</p>

            <p className="text-lg text-white/80 mb-8 max-w-3xl mx-auto">{description}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={
                  primaryButton.href.startsWith('#')
                    ? primaryButton.href
                    : primaryButton.href.replace('{lang}', lang)
                }
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#c7a97c] font-medium rounded-lg hover:bg-white/90 transition-colors duration-200 text-lg"
              >
                {primaryButton.text}
              </a>
              <a
                href={secondaryButton.href}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-[#c7a97c] transition-colors duration-200 text-lg"
              >
                {secondaryButton.text}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
