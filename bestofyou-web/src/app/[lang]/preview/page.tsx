'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import PreviewLanguageSwitcher from '@/components/PreviewLanguageSwitcher';
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import styles from './preview.module.css';

export default function PreviewPage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isMounted, setIsMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  // Set launch date to September 1st, 2025
  const launchDate = new Date('2025-09-01T00:00:00').getTime();

  useEffect(() => {
    setIsMounted(true);
    document.body.classList.add(styles.previewPage);
    
    return () => {
      document.body.classList.remove(styles.previewPage);
    };
  }, [styles.previewPage]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  const params = useParams();
  const lang = (params?.lang as Lang) || 'de';
  const t = previewTranslations[lang as keyof typeof previewTranslations] || previewTranslations.en;

  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-beige-50 flex flex-col">
      {/* Header space */}
      <div className="h-16 bg-beige-50 w-full"></div>
      
      <main className="flex-1 container mx-auto px-4 py-8 flex flex-col items-center justify-center">
        {/* Horizontal language selector */}
        <PreviewLanguageSwitcher currentLang={lang} />
        <div className="text-center max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold">
              <span className="text-gold-600">BestOf</span>
              <span className="text-gray-800">You</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 text-center">
              Aesthetic
            </h2>
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">
            {t.title}
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            {t.description}
          </p>

          <div className="flex justify-center items-center space-x-4 md:space-x-6 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">
                {timeLeft.days}
              </div>
              <div className="text-sm md:text-base text-gray-600">{t.days}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">
                {timeLeft.hours}
              </div>
              <div className="text-sm md:text-base text-gray-600">{t.hours}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">
                {timeLeft.minutes}
              </div>
              <div className="text-sm md:text-base text-gray-600">{t.minutes}</div>
            </div>
            <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
            <div className="text-center">
              <div className="text-3xl md:text-5xl font-bold text-gold-600">
                {timeLeft.seconds}
              </div>
              <div className="text-sm md:text-base text-gray-600">{t.seconds}</div>
            </div>
          </div>
          <p className="text-lg text-gray-600 text-center mb-12">
            {t.launchDate}
          </p>
        </div>
      </main>
      
      {/* Footer space */}
      <div className="h-16 bg-beige-50 w-full"></div>
    </div>
  );
}
