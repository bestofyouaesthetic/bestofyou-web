'use client';

import React, { useState, useEffect } from 'react';

interface ShoreCalendarProps {
  title?: string;
  description?: string;
  className?: string;
}

export default function ShoreCalendar({
  title = 'Termin buchen',
  description = 'Wählen Sie einen passenden Termin für Ihre Beratung',
  className = '',
}: ShoreCalendarProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Load the Shore widget script immediately when component mounts
    const script = document.createElement('script');
    script.src = 'https://connect.shore.com/widget/loading.js';
    script.async = true;
    document.head.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.querySelector(
        'script[src="https://connect.shore.com/widget/loading.js"]'
      );
      if (existingScript) {
        document.head.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <div className={`bg-white rounded-lg shadow-md p-6 ${className}`}>
      <div className="text-center mb-8">
        <h2 className="text-2xl font-serif font-light text-gray-800 mb-3">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      {/* Show Calendar Iframe Directly */}
      <div className="relative">
        {/* Loading State */}
        {!isLoaded && (
          <div className="flex items-center justify-center h-[950px] bg-gray-100 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#c7a97c] mx-auto mb-4"></div>
              <p className="text-gray-600">Kalender wird geladen...</p>
            </div>
          </div>
        )}

        {/* Shore Calendar Iframe */}
        <iframe
          src="https://connect.shore.com/widget/bestofyou-aesthetic?locale=de"
          width="100%"
          height="950"
          frameBorder="0"
          className={`rounded-lg transition-opacity duration-300 ${isLoaded ? 'opacity-100' : 'opacity-0 absolute top-0 left-0'}`}
          onLoad={() => setIsLoaded(true)}
          title="Shore Calendar Booking"
          loading="lazy"
        />
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">Hinweis:</p>
            <p>
              Nach der Terminbuchung erhalten Sie eine Bestätigungsmail mit allen wichtigen
              Informationen zu Ihrem Beratungstermin.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
