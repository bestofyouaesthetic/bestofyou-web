'use client';

import React, { useEffect, useRef, useState } from 'react';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?:
    | 'fadeInUp'
    | 'fadeInLeft'
    | 'fadeInRight'
    | 'fadeIn'
    | 'scaleIn'
    | 'bounceIn'
    | 'slideInUp'
    | 'zoomIn'
    | 'flipIn'
    | 'pulseIn'
    | 'bounceDown';
  delay?: number;
  duration?: number;
  threshold?: number;
  immediate?: boolean; // New prop to show content immediately
}

export default function AnimatedSection({
  children,
  className = '',
  animation = 'fadeInUp',
  delay = 0,
  duration = 600,
  threshold = 0.1,
  immediate = true, // Default to immediate display
}: AnimatedSectionProps) {
  const [isVisible, setIsVisible] = useState(immediate); // Start visible if immediate
  const [hasAnimated, setHasAnimated] = useState(immediate);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (immediate) {
      // For immediate display, just trigger animation after delay
      const timer = setTimeout(() => {
        setIsVisible(true);
        setHasAnimated(true);
      }, delay);
      return () => clearTimeout(timer);
    }

    // Enhanced intersection observer logic for scroll-triggered animations
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Trigger animation when entering viewport
          setTimeout(() => {
            setIsVisible(true);
            setHasAnimated(true);
          }, delay);
        } else {
          // Reset animation when leaving viewport (for re-triggering)
          setIsVisible(false);
          setHasAnimated(false);
        }
      },
      {
        threshold: 0.33, // Trigger when first third of element is visible
        rootMargin: '0px 0px 0px 0px', // No margin adjustment
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay, threshold, hasAnimated, immediate]);

  const getAnimationClasses = () => {
    const baseClasses = 'transition-all ease-out';

    if (!isVisible) {
      switch (animation) {
        case 'fadeInUp':
          return `${baseClasses} opacity-0 translate-y-8`;
        case 'fadeInLeft':
          return `${baseClasses} opacity-0 -translate-x-8`;
        case 'fadeInRight':
          return `${baseClasses} opacity-0 translate-x-8`;
        case 'fadeIn':
          return `${baseClasses} opacity-0`;
        case 'scaleIn':
          return `${baseClasses} opacity-0 scale-95`;
        case 'bounceIn':
          return `${baseClasses} opacity-0 scale-75 translate-y-8`;
        case 'slideInUp':
          return `${baseClasses} opacity-0 translate-y-12`;
        case 'zoomIn':
          return `${baseClasses} opacity-0 scale-50`;
        case 'flipIn':
          return `${baseClasses} opacity-0 rotate-y-90 scale-95`;
        case 'pulseIn':
          return `${baseClasses} opacity-0 scale-90`;
        case 'bounceDown':
          return `${baseClasses} opacity-0 -translate-y-24`;
        default:
          return `${baseClasses} opacity-0 translate-y-8`;
      }
    }

    switch (animation) {
      case 'fadeInUp':
        return `${baseClasses} opacity-100 translate-y-0`;
      case 'fadeInLeft':
        return `${baseClasses} opacity-100 translate-x-0`;
      case 'fadeInRight':
        return `${baseClasses} opacity-100 translate-x-0`;
      case 'fadeIn':
        return `${baseClasses} opacity-100`;
      case 'scaleIn':
        return `${baseClasses} opacity-100 scale-100`;
      case 'bounceIn':
        return `${baseClasses} opacity-100 scale-100 translate-y-0 animate-bounce-in`;
      case 'slideInUp':
        return `${baseClasses} opacity-100 translate-y-0`;
      case 'zoomIn':
        return `${baseClasses} opacity-100 scale-100`;
      case 'flipIn':
        return `${baseClasses} opacity-100 rotate-y-0 scale-100`;
      case 'pulseIn':
        return `${baseClasses} opacity-100 scale-100 animate-pulse-in`;
      case 'bounceDown':
        return `${baseClasses} opacity-100 translate-y-0 animate-bounce-down`;
      default:
        return `${baseClasses} opacity-100 translate-y-0`;
    }
  };

  return (
    <div
      ref={ref}
      className={`${getAnimationClasses()} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  );
}
