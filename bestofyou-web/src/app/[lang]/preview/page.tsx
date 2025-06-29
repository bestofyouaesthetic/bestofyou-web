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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for joining our VIP list! You will receive early-bird access details soon.');
    setFormData({ name: '', email: '' });
  };

  const params = useParams();
  const lang = (params?.lang as Lang) || 'en';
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

          {/* VIP Form - Temporarily Hidden
          <div className="mt-12 max-w-md mx-auto w-full">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              {lang === 'en' 
                ? 'Join our VIP list for exclusive access' 
                : lang === 'de'
                ? 'Werden Sie Teil unserer VIP-Liste für exklusiven Zugang'
                : 'انضم إلى قائمة VIP الخاصة بنا للوصول الحصري'}
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    {lang === 'en' 
                      ? 'Your Name' 
                      : lang === 'de'
                      ? 'Ihr Name'
                      : 'اسمك'}
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {lang === 'en' 
                      ? 'Email Address' 
                      : lang === 'de'
                      ? 'E-Mail-Adresse'
                      : 'البريد الإلكتروني'}
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gold-600 text-white py-2 px-4 rounded-md hover:bg-gold-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500"
                >
                  {lang === 'en' 
                    ? 'Get Early Access' 
                    : lang === 'de'
                    ? 'Frühzeitigen Zugang erhalten'
                    : 'احصل على وصول مبكر'}
                </button>
              </form>
            </div>
          </div>
          */}

          {/* VIP Form - Temporarily Hidden
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg max-w-md mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Join Our VIP List</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold-500 focus:border-gold-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold-600 text-white py-3 px-6 rounded-md font-medium hover:bg-gold-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold-500"
              >
                Get Early-Bird Discount
              </button>
            </form>
            <p className="text-sm text-gray-500 mt-4 text-center">
              VIP members receive 15% off their first treatment + exclusive access
            </p>
          </div>
          */}
        </div>
      </main>
      
      {/* Footer space */}
      <div className="h-16 bg-beige-50 w-full"></div>
    </div>
  );
}
