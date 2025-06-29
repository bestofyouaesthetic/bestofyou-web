'use client';

import { useState, useEffect } from 'react';
import Head from 'next/head';

export default function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isMounted, setIsMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });

  // Set launch date to September 1st, 2025
  const launchDate = new Date('2025-09-01T00:00:00').getTime();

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
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData);
    alert('Thank you for joining our VIP list! You will receive early-bird access details soon.');
    setFormData({ name: '', email: '' });
  };

  if (!isMounted) {
    return null; // Prevent hydration mismatch
  }

  return (
    <div className="min-h-screen bg-beige-50">
      <Head>
        <title>BestOfYou Aesthetic - Coming Soon</title>
        <meta name="description" content="BestOfYou Aesthetic - Opening September 1st, 2025. Join our exclusive VIP preview." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="container mx-auto px-4 py-16 md:py-24 lg:py-32 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center max-w-3xl mx-auto">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-8">
            <span className="text-gold-600">BestOf</span>
            <span className="text-black">You</span>
            <span className="block text-2xl md:text-3xl mt-4 text-gray-700">Aesthetic</span>
          </h1>
          
          {/* Opening Date */}
          <p className="text-xl md:text-2xl text-gray-800 mb-12">
            Opening September 1st, 2025
          </p>
          
          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join our exclusive VIP preview and experience premium aesthetic treatments at our state-of-the-art clinic
          </p>
          <p className="text-md md:text-lg text-gold-700 font-medium mb-12">
            Coming soon to Bonn, Germany
          </p>
          
          {/* Countdown */}
          <div className="mb-16">
            <h2 className="text-2xl font-semibold mb-6 text-gray-800">
              Launch Countdown
            </h2>
            <div className="flex justify-center gap-4 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-gold-600">
                  {timeLeft.days}
                </div>
                <div className="text-sm uppercase text-gray-600">Days</div>
              </div>
              <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-gold-600">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <div className="text-sm uppercase text-gray-600">Hours</div>
              </div>
              <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-gold-600">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <div className="text-sm uppercase text-gray-600">Minutes</div>
              </div>
              <div className="text-3xl md:text-5xl font-bold text-gold-600">:</div>
              <div className="text-center">
                <div className="text-3xl md:text-5xl font-bold text-gold-600">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <div className="text-sm uppercase text-gray-600">Seconds</div>
              </div>
            </div>
          </div>
          
          {/* VIP Form */}
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-md mx-auto">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-800">
              Join our VIP List
            </h2>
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
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500"
                  placeholder="Your name"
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
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-gold-500 focus:border-gold-500"
                  placeholder="your@email.com"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gold-600 text-white py-3 px-6 rounded-md font-medium hover:bg-gold-700 transition duration-200"
              >
                Get Early-Bird Discount
              </button>
              <p className="text-sm text-gray-600 text-center mt-4">
                VIP members receive 15% off their first treatment + exclusive access
              </p>
            </form>
          </div>
        </div>
      </main>

      <footer className="py-6 text-center text-sm text-gray-600">
        <p>© {new Date().getFullYear()} BestOfYou Aesthetic. All rights reserved.</p>
      </footer>
    </div>
  );
}
