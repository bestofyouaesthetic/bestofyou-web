'use client';

import { useState, useEffect } from 'react';

export function DaysCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: '00' });
  const [isMounted, setIsMounted] = useState(false);
  const launchDate = new Date('2025-09-16T00:00:00').getTime();

  useEffect(() => {
    setIsMounted(true);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, '0'),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="mb-8">
      <div className="flex items-center justify-center space-x-2 sm:space-x-4">
        <div className="text-center">
          <div className="text-sm sm:text-2xl md:text-3xl font-light text-gray-600">Noch</div>
        </div>
        <div className="text-center">
          <div className="text-2xl sm:text-4xl md:text-5xl font-light text-gray-800">
            {timeLeft.days}
          </div>
          <div className="text-xs sm:text-sm md:text-base text-gray-600">Tage</div>
        </div>
        <div className="text-center">
          <div className="text-sm sm:text-2xl md:text-3xl font-light text-gray-600">
            bis zur Eröffnung
          </div>
        </div>
      </div>
    </div>
  );
}
