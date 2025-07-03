'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import { Suspense } from 'react';

// Client component that uses searchParams
function BookingWidgetContent({ lang }: { lang: string }) {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setShowBookingModal(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <div className="mt-8 text-center">
        <button
          onClick={() => setShowBookingModal(true)}
          className="inline-block px-8 py-3 text-white font-medium rounded-md shadow-lg hover:opacity-90 transition-opacity"
          style={{ backgroundColor: '#1162e5' }}
        >
          {lang === 'de' ? 'Jetzt buchen' : lang === 'ar' ? 'احجز الآن' : 'Book Now'}
        </button>
      </div>

      <Script src="https://connect.shore.com/widget/loading.js" strategy="afterInteractive" />

      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            ref={modalRef}
            className="bg-white rounded-lg shadow-xl w-full max-w-4xl h-[80vh] flex flex-col"
          >
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-medium">
                {lang === 'de'
                  ? 'Termin buchen'
                  : lang === 'ar'
                    ? 'احجز موعدًا'
                    : 'Book an Appointment'}
              </h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="flex-1">
              <iframe
                src={`https://connect.shore.com/widget/bestofyou-aesthetic?locale=${lang}`}
                className="w-full h-full border-0"
                title={lang === 'de' ? 'Buchungstermin' : 'Booking'}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// Wrapper component that handles the search params
function BookingWidget({ lang }: { lang: string }) {
  const searchParams = useSearchParams();
  const showBookingWidget = searchParams?.get('booking') === 'true';

  if (!showBookingWidget) return null;

  return <BookingWidgetContent lang={lang} />;
}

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

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 pt-24 pb-8 flex flex-col items-center justify-center">
        {/* Horizontal language selector */}
        <PreviewLanguageSwitcher currentLang={lang} />
        <div className="text-center max-w-3xl mx-auto">
          <div className="mb-8 flex justify-center">
            <img 
              src="/logo.png" 
              alt="BestOfYou Aesthetic Logo" 
              className="h-48 w-auto" // Increased size
            />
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

          {/* Booking Widget - Wrapped in Suspense for client-side search params */}
          <Suspense fallback={null}>
            <BookingWidget lang={lang} />
          </Suspense>
        </div>
      </main>
    </div>
  );
}
