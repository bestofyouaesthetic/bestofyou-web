'use client';

import { useState, useEffect } from 'react';
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';

interface CountdownTimerProps {
  lang: Lang;
}

export function CountdownTimer({ lang }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  const [isMounted, setIsMounted] = useState(false);

  const t = previewTranslations[lang] || previewTranslations.de;
  const launchDate = new Date('2025-09-16T00:00:00').getTime(); // Mid-September 2025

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
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          .toString()
          .padStart(2, '0'),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
          .toString()
          .padStart(2, '0'),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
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
    <div className="flex justify-center items-center space-x-4 md:space-x-6 mb-12">
      <div className="text-center">
        <div className="text-3xl md:text-5xl font-bold text-brand-face">{timeLeft.days}</div>
        <div className="text-sm md:text-base text-gray-600">{t.days}</div>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-brand-face">:</div>
      <div className="text-center">
        <div className="text-3xl md:text-5xl font-bold text-brand-face">{timeLeft.hours}</div>
        <div className="text-sm md:text-base text-gray-600">{t.hours}</div>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-brand-face">:</div>
      <div className="text-center">
        <div className="text-3xl md:text-5xl font-bold text-brand-face">{timeLeft.minutes}</div>
        <div className="text-sm md:text-base text-gray-600">{t.minutes}</div>
      </div>
      <div className="text-3xl md:text-5xl font-bold text-brand-face">:</div>
      <div className="text-center">
        <div className="text-3xl md:text-5xl font-bold text-brand-face">{timeLeft.seconds}</div>
        <div className="text-sm md:text-base text-gray-600">{t.seconds}</div>
      </div>
    </div>
  );
}
