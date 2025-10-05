'use client';

import { useEffect } from 'react';

interface AnchorScrollHandlerProps {
  delay?: number;
}

export default function AnchorScrollHandler({ delay = 800 }: AnchorScrollHandlerProps) {
  useEffect(() => {
    const scrollToElement = (elementId: string) => {
      // Add a small delay to ensure the DOM is ready
      setTimeout(() => {
        const element = document.getElementById(elementId);
        console.log('Scrolling to element:', elementId, 'found:', element);

        if (element) {
          // Use the native scrollIntoView with the CSS scroll-mt-* classes handling the offset
          element.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
          console.log('Scrolled to element');
        }
      }, 100);
    };

    const handleAnchorScroll = () => {
      // Check if there's a hash in the URL
      const hash = window.location.hash;
      if (hash && (hash.startsWith('#vip-form') || hash.startsWith('#appointment-form'))) {
        // Add a delay to allow the page to fully render
        setTimeout(() => {
          const elementId = hash.substring(1); // Remove the # symbol
          scrollToElement(elementId);
        }, delay);
      }
    };

    // Handle direct clicks on anchor links
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement;

      if (link) {
        const href = link.getAttribute('href');

        if (href && (href.startsWith('#vip-form') || href.startsWith('#appointment-form'))) {
          event.preventDefault();
          console.log('Handling click for:', href);

          // Update the URL hash
          window.history.pushState(null, '', href);

          const elementId = href.substring(1); // Remove the # symbol
          scrollToElement(elementId);
        }
      }
    };

    // Run on initial load
    handleAnchorScroll();

    // Listen for hash changes (in case user navigates back/forward)
    const handleHashChange = () => {
      handleAnchorScroll();
    };

    // Listen for clicks on anchor links
    document.addEventListener('click', handleClick);
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [delay]);

  return null; // This component doesn't render anything
}
