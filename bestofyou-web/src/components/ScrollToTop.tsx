'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    // Apply scroll-to-top on all page navigations
    if (typeof window !== 'undefined') {
      const scrollToTop = () => {
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      };

      // Immediate scroll to top
      scrollToTop();

      // Additional attempts to ensure it works reliably
      const timer = setTimeout(scrollToTop, 10);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [pathname]);

  return null;
}
