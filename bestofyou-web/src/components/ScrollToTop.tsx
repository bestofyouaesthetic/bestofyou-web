'use client';
import { useEffect } from 'react';

export default function ScrollToTop() {

  useEffect(() => {
    // Disable Next.js scroll restoration temporarily
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      const originalScrollRestoration = window.history.scrollRestoration;
      window.history.scrollRestoration = 'manual';

      // Force scroll to top immediately
      const scrollToTop = () => {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      };

      // Multiple attempts to ensure it works
      scrollToTop();

      const timers = [
        setTimeout(scrollToTop, 0),
        setTimeout(scrollToTop, 10),
        setTimeout(scrollToTop, 50),
        setTimeout(scrollToTop, 100),
      ];

      // Restore scroll restoration after a delay
      const restoreTimer = setTimeout(() => {
        window.history.scrollRestoration = originalScrollRestoration;
      }, 500);

      return () => {
        timers.forEach(clearTimeout);
        clearTimeout(restoreTimer);
        window.history.scrollRestoration = originalScrollRestoration;
      };
    }
  }, []);

  return null;
}
