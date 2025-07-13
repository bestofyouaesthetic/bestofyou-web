'use client';
import { useEffect } from 'react';

export default function ScrollRestorer() {
  useEffect(() => {
    const y = sessionStorage.getItem('scrollY');
    if (y) {
      window.scrollTo(0, parseInt(y, 10));
      sessionStorage.removeItem('scrollY');
    }
  }, []);
  return null;
}
