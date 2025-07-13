import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  // Try to extract the language from the current path, fallback to 'de'
  const langMatch = pathname.match(/^\/(\w{2})/);
  const lang = langMatch ? langMatch[1] : 'de';
  return (
    <footer className="bg-beige-200 text-sm font-light text-brand-best border-t mt-16 py-8">
      <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-6 text-center md:text-left">
        <div>
          <p className="font-semibold">Best of You Aesthetics</p>
          <p>Am Michaelshof 4A/3. OG, 53177 Bonn</p>
        </div>
        <div>
          <Link href={`/${lang}/impressum`} className="hover:underline">
            Impressum
          </Link>{' '}
          ·{' '}
          <Link href={`/${lang}/datenschutz`} className="hover:underline">
            Datenschutz
          </Link>
        </div>
        <div>
          <p>© {new Date().getFullYear()} Best of You Aesthetics – Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
}
