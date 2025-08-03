import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import { renderIcon, IconType } from '@/util/icons';

interface HeroSectionProps {
  image: {
    src: string;
    alt: string;
  };
  category: string;
  title: React.ReactNode;
  description: string;
  lang: Lang;
  ctaHref?: string;
  ctaText?: string;
  icon?: IconType;
}

export default function HeroSection({ 
  image, 
  category, 
  title, 
  description, 
  lang, 
  ctaHref, 
  ctaText,
  icon 
}: HeroSectionProps) {
  return (
    <section className="relative w-screen left-1/2 right-1/2 -mx-[50vw] border-0 outline-none bg-gray-50">
      {/* Hero Content */}
      <div className="relative min-h-[70vh] flex flex-col lg:flex-row items-center border-0 outline-none">
        {/* Text Content - Left Column */}
        <section className="relative z-10 max-w-7xl px-6 md:px-4 ml-0 lg:ml-52 border-0 outline-none order-2 lg:order-none py-8 lg:py-0 lg:w-1/2">
          <div className="max-w-2xl border-0 outline-none">
            {/* Golden Line and Category */}
            <div className="flex items-center mb-6 border-0 outline-none">
              <div className="w-8 h-px bg-[#C7B78B] mr-4"></div>
              <span className="text-sm font-medium text-[#c7a97c] tracking-wide uppercase">
                {category}
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 border-0 outline-none">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light text-gray-800 leading-tight border-0 outline-none">
                {title}
              </h1>
            </div>

            {/* Description */}
            <p className="text-xl text-gray-700 max-w-2xl leading-relaxed mt-6 border-0 outline-none">
              {description}
            </p>

            {/* CTA Button */}
            {ctaHref && ctaText && (
              <div className="pt-6 border-0 outline-none">
                <Link
                  href={ctaHref}
                  className="inline-flex items-center px-8 py-4 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200 border-0 outline-none"
                >
                  {ctaText}
                  {icon && renderIcon(icon)}
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Image - Right Column */}
        <section className="relative w-full h-64 lg:w-1/2 lg:h-auto lg:relative lg:z-0 border-0 outline-none order-1 lg:order-none">
          <picture>
            <img
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover object-center lg:object-cover border-0 outline-none"
            />
          </picture>
        </section>
      </div>
    </section>
  );
} 