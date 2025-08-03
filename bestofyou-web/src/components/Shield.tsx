import React from 'react';
import Logo from './Logo';

interface ShieldProps {
  variant?: 'elevator' | 'street';
  className?: string;
}

export default function Shield({ variant = 'elevator', className = '' }: ShieldProps) {
  return (
    <div className={`bg-white/90 backdrop-blur-sm rounded-lg shadow-lg border border-gray-200 p-8 w-[500px] ${className}`}>
      {/* Upper part - Logo component full width */}
      <div className="mb-6">
        <div className="w-full">
          <div className="flex items-center justify-between w-full">
            {/* Text */}
            <div className="flex flex-col justify-center mr-1">
              <span className="text-[32px] md:text-[36px] lg:text-[40px] font-serif font-semibold leading-tight tracking-[0.058em] md:tracking-[0.05em] text-gray-700 mb-1">
                Best of You
              </span>
              <span className="text-[22px] md:text-[24px] lg:text-[26px] font-medium leading-tight tracking-[0.4em] pl-[1px] text-gray-700">
                AESTHETICS
              </span>
            </div>
            {/* Logo SVG */}
            <img
              src="/logo.svg"
              alt="Best of You Aesthetic Logo"
              className="h-32 md:h-36 lg:h-40 filter brightness-0 saturate-100 invert-27 sepia-51 saturate-2871 hue-rotate-5 brightness-95 contrast-86"
              style={{ cursor: 'pointer' }}
            />
          </div>
        </div>
      </div>

      {/* Bottom layout */}
      <div className="flex justify-between items-start mb-4">
        {/* Left - QR Code */}
        <div className="flex-1">
          <img 
            src="/bestofyou-aesthetic.de.jpeg" 
            alt="QR Code"
            className="w-20 h-20 object-cover rounded"
          />
        </div>

        {/* Right - Floor Info and Website */}
        <div className="flex-1 text-right">
          <div className="text-2xl text-gray-700 font-medium mb-2">
            3. Etage
          </div>
          <div className="text-sm text-gray-600 font-medium">
            www.bestofyouaesthetic.de
          </div>
        </div>
      </div>
    </div>
  );
} 