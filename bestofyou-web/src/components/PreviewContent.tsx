'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';

interface PreviewContentProps {
  lang: string;
}

export function PreviewContent({ lang: initialLang }: PreviewContentProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  });
  const [isMounted, setIsMounted] = useState(false);
  const params = useParams();

  // Use the lang from props if available, otherwise fall back to params or 'de'
  const lang = (params?.lang as Lang) || initialLang || 'de';
  const t = previewTranslations[lang as keyof typeof previewTranslations] || previewTranslations.en;

  // Set launch date to September 1st, 2025
  const launchDate = new Date('2025-09-01T00:00:00').getTime();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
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
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 pt-24 pb-8 flex flex-col items-center justify-center">
        {/* Horizontal language selector */}
        <PreviewLanguageSwitcher currentLang={lang} />
        <div className="text-center max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2">BestOfYou</h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gold-600">Aesthetic</h2>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">{t.title}</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">{t.description}</p>

          <div className="flex justify-center items-center space-x-4 md:space-x-6 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">{timeLeft.days}</div>
              <div className="text-sm md:text-base text-gray-600">{t.days}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">{timeLeft.hours}</div>
              <div className="text-sm md:text-base text-gray-600">{t.hours}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">{timeLeft.minutes}</div>
              <div className="text-sm md:text-base text-gray-600">{t.minutes}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">{timeLeft.seconds}</div>
              <div className="text-sm md:text-base text-gray-600">{t.seconds}</div>
            </div>
          </div>
          <p className="text-lg text-gray-600 text-center mb-12">{t.launchDate}</p>
        </div>
      </main>
    </div>
  );
}
