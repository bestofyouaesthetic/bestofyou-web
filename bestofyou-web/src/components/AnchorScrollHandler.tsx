'use client';

import { useEffect } from 'react';

interface AnchorScrollHandlerProps {
  delay?: number;
}

export default function AnchorScrollHandler({ delay = 800 }: AnchorScrollHandlerProps) {
  useEffect(() => {
    const handleAnchorScroll = () => {
      // Check if there's a hash in the URL
      const hash = window.location.hash;
      if (hash && hash.startsWith('#vip-form')) {
        // Add a delay to allow the page to fully render
        setTimeout(() => {
          const element = document.getElementById('vip-form');
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }, delay);
      }
    };

    // Run on initial load
    handleAnchorScroll();

    // Also listen for hash changes (in case user navigates back/forward)
    const handleHashChange = () => {
      handleAnchorScroll();
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [delay]);

  return null; // This component doesn't render anything
}
