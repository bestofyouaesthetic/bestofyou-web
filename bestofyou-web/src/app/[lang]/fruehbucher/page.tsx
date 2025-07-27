import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface FruhbucherPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function FruhbucherPage({ params }: FruhbucherPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb Navigation */}
        <nav className="text-sm text-gray-600 mb-4 flex items-center flex-wrap">
          <Link href={`/${lang}`} className="hover:text-[#C7B78B] flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
            Home
          </Link>
          <span className="mx-2 text-gray-400">&gt;</span>
          <span className="text-[#7A4D32]">Frühbucher-Vorteil</span>
        </nav>

        {/* Hero Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A4D32] mb-4">
              Frühbucher-Vorteil sichern
            </h1>
            <h2 className="text-xl md:text-2xl text-[#C7B78B] font-semibold mb-2">
              Werden Sie Teil unserer exklusiven Liste
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Sichern Sie sich als Erste Informationen zu Eröffnungsangeboten, exklusiven Terminen
              und besonderen Vorteilen.
            </p>
            <div className="inline-block bg-[#7A4D32]/10 text-[#7A4D32] px-4 py-2 rounded-full text-sm font-medium">
              Eröffnung im September 2025
            </div>
          </div>
        </section>

        {/* Coming Soon Form */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-[#E8DCC0] to-[#f9f6f0] rounded-lg p-8 text-center">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-4">
              Frühbucher-Formular folgt zur Eröffnung
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto mb-6">
              Unser exklusives Frühbucher-Formular wird bei der Eröffnung unserer Klinik verfügbar
              sein. Hier können Sie sich für spezielle Angebote und Termine vormerken lassen.
            </p>
            <Link
              href={`/${lang}`}
              className="inline-block bg-[#7A4D32] text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#7A4D32]/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Zurück zur Startseite
            </Link>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-[#7A4D32] mb-6 text-center">
            Ihre Vorteile als Frühbucher
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-[#C7B78B] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Erste Termine</h4>
              <p className="text-sm text-gray-600">
                Sichern Sie sich die ersten verfügbaren Termine
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-[#C7B78B] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Exklusive Angebote</h4>
              <p className="text-sm text-gray-600">
                Erhalten Sie Zugang zu speziellen Eröffnungsangeboten
              </p>
            </div>

            <div className="bg-white rounded-lg p-6 text-center shadow-lg">
              <div className="w-16 h-16 bg-[#C7B78B] rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Persönliche Beratung</h4>
              <p className="text-sm text-gray-600">
                Individuelle Beratung durch unser erfahrenes Team
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
