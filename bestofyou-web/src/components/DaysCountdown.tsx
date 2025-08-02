'use client';

import { useState, useEffect } from 'react';

export function DaysCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: '00' });
  const [displayDays, setDisplayDays] = useState('00');
  const [isMounted, setIsMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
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

      const newDays = Math.floor(distance / (1000 * 60 * 60 * 24))
        .toString()
        .padStart(2, '0');

      setTimeLeft({
        days: newDays,
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate]);

  // Animation effect when days change
  useEffect(() => {
    if (isMounted && timeLeft.days !== displayDays) {
      setIsAnimating(true);

      // Animate from current display to target
      const targetDays = parseInt(timeLeft.days);
      const currentDays = parseInt(displayDays);

      if (targetDays !== currentDays) {
        const duration = 1000; // 1 second animation
        const steps = 30; // 30 steps for smooth animation
        const stepDuration = duration / steps;
        const increment = (targetDays - currentDays) / steps;

        let currentStep = 0;
        const animationInterval = setInterval(() => {
          currentStep++;
          const animatedValue = Math.round(currentDays + increment * currentStep);
          setDisplayDays(animatedValue.toString().padStart(2, '0'));

          if (currentStep >= steps) {
            setDisplayDays(timeLeft.days);
            setIsAnimating(false);
            clearInterval(animationInterval);
          }
        }, stepDuration);

        return () => clearInterval(animationInterval);
      }
    }
  }, [timeLeft.days, displayDays, isMounted]);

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
          <div
            className={`text-2xl sm:text-4xl md:text-5xl font-light text-gray-800 transition-all duration-300 ${
              isAnimating ? 'animate-pulse scale-110' : ''
            }`}
            style={{
              transform: isAnimating ? 'rotateY(360deg)' : 'rotateY(0deg)',
              transition: isAnimating ? 'transform 1s ease-in-out' : 'none',
            }}
          >
            {displayDays}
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
