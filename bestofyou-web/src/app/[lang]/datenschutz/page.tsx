import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

export default async function PreviewPage({ params }: { params: Promise<{ lang: string }> }) {
  // Await the params before using them
  const { lang } = await params;

  // Ensure the language is valid
  if (!isLang(lang)) {
    notFound();
  }

  return (
    <div className="container mx-auto px-5 py-8 max-w-4xl sm:py-10 md:px-4 md:py-12">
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
          Datenschutzerklärung
        </h1>
      </div>

      <div className="prose prose-sm sm:prose-base max-w-none text-slate-700 leading-relaxed space-y-3 sm:space-y-4">
        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          1. Verantwortliche Stelle
        </h3>
        <p className="text-sm sm:text-base">
          Haddad & Shubei Management GbR
          <br />
          Argelanderstraße 106
          <br />
          53115 Bonn
          <br />
          E-Mail: info@bestofyou-aesthetic.de
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-8 sm:mt-10 mb-1.5 sm:mb-2">
          2. Erhebung personenbezogener Daten
        </h3>
        <p className="mb-1.5 sm:mb-2">
          Bei der Kontaktaufnahme mit uns werden folgende Daten verarbeitet:
        </p>
        <ul className="list-disc pl-5 sm:pl-6 space-y-1 sm:space-y-1.5 marker:text-brand-face/80 mb-3 sm:mb-4">
          <li className="pl-2">Name</li>
          <li className="pl-2">E-Mail-Adresse</li>
          <li className="pl-2">Freiwillige Nachricht</li>
          <li className="pl-2">Zeitpunkt der Übermittlung</li>
        </ul>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          3. Zweck der Datenverarbeitung
        </h3>
        <p className="text-sm sm:text-base font-medium">
          Ihre Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage und für die Zusendung von
          Informationen über unsere bevorstehende Eröffnung verwendet.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          4. Rechtsgrundlage
        </h3>
        <p className="text-sm sm:text-base">
          Die Verarbeitung Ihrer Daten erfolgt auf Grundlage Ihrer freiwilligen Einwilligung (Art. 6
          Abs. 1 lit. a DSGVO).
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          5. Speicherdauer
        </h3>
        <p className="text-sm sm:text-base">
          Ihre Daten werden gelöscht, sobald sie für die Erreichung des Zweckes nicht mehr
          erforderlich sind.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          6. Betroffenenrechte
        </h3>
        <p className="text-sm sm:text-base">
          Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
          Widerspruch gegen die Verarbeitung sowie auf Datenübertragbarkeit.
        </p>

        <h3 className="text-xl sm:text-2xl font-semibold text-slate-800 mt-6 sm:mt-8 mb-1.5 sm:mb-2">
          7. Beschwerderecht
        </h3>
        <p className="text-sm sm:text-base">
          Sie haben das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren.
        </p>
      </div>
    </div>
  );
}
