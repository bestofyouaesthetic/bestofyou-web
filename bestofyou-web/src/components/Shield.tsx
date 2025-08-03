import React from 'react';
import Logo from './Logo';

interface ShieldProps {
  className?: string;
}

export default function Shield({ className = '' }: ShieldProps) {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 p-6 w-[450px] h-[300px] ${className}`}>
      {/* Upper part - Logo component full width */}
      <div className="mb-3">
        <div className="w-full">
          <div className="flex items-center justify-between w-full">
            {/* Text */}
            <div className="flex flex-col justify-center mr-2">
              <span className="text-[32px] md:text-[36px] lg:text-[40px] font-serif font-semibold leading-tight tracking-[0.058em] md:tracking-[0.05em] text-gray-700 mb-1">
                Best of You
              </span>
              <span className="text-[20px] md:text-[22px] lg:text-[24px] font-medium leading-tight tracking-[0.5em] pl-[3px] text-gray-700">
                AESTHETICS
              </span>
            </div>
            {/* Logo SVG */}
            <img
              src="/logo.svg"
              alt="Best of You Aesthetic Logo"
              className="h-28 md:h-32 lg:h-36 filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86"
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      </div>

      {/* Bottom layout */}
      <div className="flex items-center mb-3">
        {/* Left - QR Code */}
        <div className="mr-4">
          <img 
            src="/bestofyou-aesthetic.de.jpeg" 
            alt="QR Code"
            className="w-24 h-24 object-cover rounded"
          />
        </div>

        {/* Right - Floor Info and Website */}
        <div className="text-left pl-4">
          <div className="text-3xl text-gray-700 font-medium mb-2">
            3. Etage
          </div>
          <div className="text-base text-gray-600 font-medium tracking-wide">
            www.bestofyou-aesthetic.de
          </div>
        </div>
      </div>
    </div>
  );
} 