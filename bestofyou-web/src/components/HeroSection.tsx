import React from 'react';
import Link from 'next/link';
import { renderIcon, IconType } from '@/util/icons';
import ClientImageWithFallback from './ClientImageWithFallback';

interface CTAConfig {
  href: string;
  text: string;
  icon?: IconType;
}

interface HeroSectionProps {
  image: {
    src: string;
    alt: string;
    fallbackSrc?: string; // Fallback image if main image fails to load
  };
  category: string;
  title: React.ReactNode;
  description: string;
  cta?: CTAConfig;
  bgColor?: string;
  contained?: boolean; // For Storybook or contained layouts
  showUploadButton?: boolean;
  onUploadClick?: () => void;
}

export default function HeroSection({
  image,
  category,
  title,
  description,
  cta,
  bgColor = 'bg-gray-100',
  contained = false,
  showUploadButton = false,
  onUploadClick,
}: HeroSectionProps) {
  return (
    <section
      className={`relative border-0 outline-none ${bgColor} ${
        contained ? 'w-full' : 'w-screen left-1/2 right-1/2 -mx-[50vw]'
      }`}
    >
      {/* Hero Content */}
      <div className="relative border-0 outline-none">
        <div className="container-content grid grid-cols-1 lg:grid-cols-2 items-stretch min-h-[70vh] gap-y-8 gap-x-6 md:gap-x-10 xl:gap-x-16 overflow-visible">
          {/* Text Content - Left Column */}
          <section
            className={`relative z-10 border-0 outline-none order-2 lg:order-none py-8 lg:py-12 flex items-center`}
          >
            <div className="max-w-2xl border-0 outline-none">
              {/* Golden Line and Category */}
              <div className="flex items-center mb-4 md:mb-6 border-0 outline-none">
                <div className="w-6 md:w-8 h-px bg-[#C7B78B] mr-3 md:mr-4"></div>
                <span className="text-xs md:text-sm font-medium text-[#c7a97c] tracking-wide uppercase">
                  {category}
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2 md:space-y-4 border-0 outline-none">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-light text-gray-800 leading-tight border-0 outline-none">
                  {title}
                </h1>
              </div>

              {/* Description */}
              <p className="text-base md:text-lg lg:text-xl text-gray-700 max-w-2xl leading-relaxed mt-4 md:mt-6 border-0 outline-none">
                {description}
              </p>

              {/* CTA Button */}
              {cta && (
                <div className="pt-4 md:pt-6 border-0 outline-none">
                  <Link
                    href={cta.href}
                    className="inline-flex items-center px-6 md:px-8 py-3 md:py-4 bg-gray-800 text-white font-medium rounded-lg hover:bg-gray-700 transition-colors duration-200 border-0 outline-none text-sm md:text-base"
                  >
                    {cta.text}
                    {cta.icon && renderIcon(cta.icon)}
                  </Link>
                </div>
              )}
            </div>
          </section>

          {/* Image - Right Column */}
          <section className="relative w-full h-full lg:relative lg:z-0 border-0 outline-none order-1 lg:order-none overflow-visible">
            <div className="block w-full h-full relative">
              <ClientImageWithFallback
                src={image.src}
                fallbackSrc={image.fallbackSrc}
                alt={image.alt}
                className="w-full h-full object-cover object-left lg:absolute lg:inset-0 lg:right-0 lg:w-auto lg:h-full lg:object-cover lg:object-left"
                style={{ overflow: 'visible' }}
              />

              {/* Upload Button - Top Right Corner */}
              {showUploadButton && onUploadClick && (
                <div className="absolute top-4 right-4 z-10 group">
                  <button
                    onClick={onUploadClick}
                    className="bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:shadow-xl relative"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                    {/* Question mark indicator */}
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                      ?
                    </div>
                  </button>

                  {/* Tooltip */}
                  <div className="absolute right-0 top-full mt-2 w-80 bg-gray-900 text-white text-xs rounded-lg p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                    <div className="space-y-2">
                      <p className="font-semibold">URL Parameter:</p>
                      <div className="bg-gray-800 p-2 rounded text-xs break-all">
                        <p>
                          <strong>Localhost (Frontend-Test):</strong>
                          <br />
                          ?uuid=abc123&uploadUrl=https://oct--bestofyou-aesthetic.netlify.app/.netlify/functions/upload-images
                        </p>
                      </div>
                      <div className="bg-gray-800 p-2 rounded text-xs break-all">
                        <p>
                          <strong>Netlify/Live (Standard):</strong>
                          <br />
                          ?uuid=abc123
                        </p>
                      </div>
                      <p className="text-gray-300 text-xs">
                        uploadUrl nur bei localhost nötig, da Backend-Funktion auf Netlify läuft
                      </p>
                    </div>
                    {/* Arrow */}
                    <div className="absolute -top-1 right-4 w-2 h-2 bg-gray-900 transform rotate-45"></div>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
