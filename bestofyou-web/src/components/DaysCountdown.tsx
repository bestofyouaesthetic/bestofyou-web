'use client';

import { useState, useEffect } from 'react';

interface DaysCountdownProps {
  lang?: string;
}

export function DaysCountdown({ lang = 'de' }: DaysCountdownProps) {
  const [timeLeft, setTimeLeft] = useState({ days: '00' });
  const [displayDays, setDisplayDays] = useState('00');
  const [isMounted, setIsMounted] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [timerEnded, setTimerEnded] = useState(false);
  const [typewriterText, setTypewriterText] = useState('');
  const [showLink, setShowLink] = useState(false);
  const launchDate = new Date('2025-10-05T00:00:00').getTime();

  const fullText = 'Soft Opening... für Early Bird Rabatte buchen, ';
  const vipLinkText = 'VIP Form ausfüllen';
  const vipSectionId = 'vip-form'; // ID of the VIP form section on home page

  // Calculate initial days for SSR/hydration
  const now = new Date().getTime();
  const distance = launchDate - now;
  const calculatedDays = Math.floor(distance / (1000 * 60 * 60 * 24));
  const initialDays = calculatedDays > 0 ? calculatedDays.toString().padStart(2, '0') : '00';

  // Check if timer has already ended (when days reach 0 or less)
  const initialTimerEnded = calculatedDays <= 0;

  // Typewriter effect
  useEffect(() => {
    if (timerEnded) {
      let currentIndex = 0;
      const typewriterInterval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setTypewriterText(fullText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typewriterInterval);
          // Show link after typewriter finishes
          setTimeout(() => {
            setShowLink(true);
          }, 500); // Small delay before showing link
        }
      }, 100); // 100ms delay between each letter

      return () => clearInterval(typewriterInterval);
    }
  }, [timerEnded, fullText]);

  useEffect(() => {
    setIsMounted(true);

    // Check for test parameter
    const urlParams = new URLSearchParams(window.location.search);
    const testCountdown = urlParams.get('test-countdown');
    if (testCountdown === 'true') {
      setTimerEnded(true);
      return;
    }

    // Set initial timer state
    if (initialTimerEnded) {
      setTimerEnded(true);
    }

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        setTimerEnded(true);
        clearInterval(timer);
        return;
      }

      const newDays = Math.floor(distance / (1000 * 60 * 60 * 24))
        .toString()
        .padStart(2, '0');

      // If days reach 0 or less, trigger the soft opening message
      if (parseInt(newDays) <= 0) {
        setTimerEnded(true);
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: newDays,
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [launchDate, initialTimerEnded]);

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
      {timerEnded ? (
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm sm:text-lg md:text-xl font-light text-white">
              {typewriterText}
              {showLink && (
                <a
                  href={`/${lang}#${vipSectionId}`}
                  onClick={e => {
                    e.preventDefault();
                    // Check if we're on the homepage
                    const isHomePage =
                      window.location.pathname === `/${lang}` || window.location.pathname === '/';

                    if (isHomePage) {
                      // If on homepage, just scroll to the VIP form section
                      const element = document.getElementById(vipSectionId);
                      if (element) {
                        element.scrollIntoView({
                          behavior: 'smooth',
                          block: 'start',
                        });
                      }
                    } else {
                      // If not on homepage, navigate to homepage with VIP form anchor
                      window.location.href = `/${lang}#${vipSectionId}`;
                    }
                  }}
                  className="text-white hover:text-gray-300 underline font-medium transition-colors duration-200 cursor-pointer"
                >
                  {vipLinkText}
                </a>
              )}
              <span className="animate-pulse">|</span>
            </div>
          </div>
        </div>
      ) : (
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
      )}
    </div>
  );
}
