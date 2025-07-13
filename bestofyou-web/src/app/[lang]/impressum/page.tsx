import { getAvailableLanguages, isLang } from '@/types/translations';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// Generate all language routes but show German content for all
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function ImpressumPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    return null; // Will be handled by not-found
  }

  return (
    <div
      className="container mx-auto px-5 py-8 max-w-4xl sm:py-10 md:px-4 md:py-12 mt-32"
      dir="ltr"
    >
      <div className="mb-6 sm:mb-8 md:mb-10">
        <Link
          href={`/${lang}`}
          className="inline-flex items-center text-brand-face hover:underline mb-4 sm:mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
          <span className="text-base sm:text-lg font-medium leading-relaxed">
            Zurück zur Startseite
          </span>
        </Link>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 md:mb-8 text-slate-800 leading-tight">
          Impressum
        </h1>
      </div>

      <div className="prose prose-sm sm:prose-base max-w-none text-slate-700 leading-relaxed space-y-3 sm:space-y-4">
        <p>Angaben gemäß § 5 TMG</p>
        <p>
          Haddad & Shubei Management GbR
          <br />
          Am Michaelshof 4A, 3. OG
          <br />
          53177 Bonn
          <br />
          Deutschland
        </p>
        <p>
          <b>Vertreten durch:</b>
          <br />
          Dr. med. Hesham Al-Haddad
          <br />
          Mokhtar Al-Shubei
        </p>
        <p>
          <b>Kontakt:</b>
          <br />
          E-Mail: info@bestofyou-aesthetic.de
          <br />
          Website:{' '}
          <a href="https://bestofyou-aesthetic.de" target="_blank" rel="noopener noreferrer">
            https://bestofyou-aesthetic.de
          </a>
        </p>
        <p>
          <b>Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:</b>
          <br />
          Dr. med. Hesham Al-Haddad
          <br />
          Mokhtar Al-Shubei
          <br />
          Am Michaelshof 4A, 3. OG
          <br />
          53177 Bonn
        </p>
      </div>
    </div>
  );
}
