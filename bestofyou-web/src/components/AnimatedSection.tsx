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
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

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
        // Clear any existing timeout
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }

        if (entry.isIntersecting) {
          // Trigger animation when entering viewport
          timeoutRef.current = setTimeout(() => {
            setIsVisible(true);
            setHasAnimated(true);
          }, delay);
        } else {
          // For bounceDown animation, be more conservative about resetting
          // Only reset if element is completely out of view
          if (animation === 'bounceDown') {
            if (entry.intersectionRatio < 0.05) {
              timeoutRef.current = setTimeout(() => {
                setIsVisible(false);
                setHasAnimated(false);
              }, 200); // Longer delay for bounceDown
            }
          } else {
            // For other animations, reset when significantly out of view
            if (entry.intersectionRatio < 0.1) {
              timeoutRef.current = setTimeout(() => {
                setIsVisible(false);
                setHasAnimated(false);
              }, 100);
            }
          }
        }
      },
      {
        threshold: [0.1, 0.33, 0.5], // Multiple thresholds for better control
        rootMargin: '0px 0px -10% 0px', // Slight bottom margin to prevent edge cases
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [delay, threshold, hasAnimated, immediate, animation]);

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
