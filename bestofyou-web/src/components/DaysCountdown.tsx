'use client';

import { useState, useEffect } from 'react';

export function DaysCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: '00' });
  const [displayDays, setDisplayDays] = useState('00');
  const [isMounted, setIsMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const launchDate = new Date('2025-10-05T00:00:00').getTime();

  // Calculate initial days for SSR/hydration
  const now = new Date().getTime();
  const distance = launchDate - now;
  const initialDays =
    distance > 0
      ? Math.floor(distance / (1000 * 60 * 60 * 24))
          .toString()
          .padStart(2, '0')
      : '00';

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

  // Show countdown by default with CSS, let JS take over after hydration
  return (
    <div
      className="mb-0 countdown-default"
      style={{
        // Ensure countdown is visible by default, even before JS loads
        display: isMounted ? 'block' : 'block',
      }}
    >
      <div className="flex items-center justify-center space-x-2 sm:space-x-3">
        <div className="text-center">
          <div className="text-sm sm:text-lg md:text-xl font-light text-white">Noch</div>
        </div>
        <div className="text-center">
          <div
            className={`text-lg sm:text-2xl md:text-3xl font-light text-white transition-all duration-300 ${
              isAnimating ? 'animate-pulse scale-110' : ''
            }`}
            style={{
              transform: isAnimating ? 'rotateY(360deg)' : 'rotateY(0deg)',
              transition: isAnimating ? 'transform 1s ease-in-out' : 'none',
            }}
          >
            {isMounted ? displayDays : initialDays}
          </div>
        </div>
        <div className="text-center">
          <div className="text-sm sm:text-lg md:text-xl font-light text-white">
            Tage bis zur Eröffnung
          </div>
        </div>
      </div>
    </div>
  );
}
