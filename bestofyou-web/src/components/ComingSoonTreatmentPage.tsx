import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import { Home, Syringe } from 'lucide-react';

interface ComingSoonTreatmentPageProps {
  lang: Lang;
  treatmentName: string;
  treatmentSlug: string;
  categoryName: string;
  categorySlug: string;
  description: string;
  useCases: string[];
  breadcrumbPath: Array<{ name: string; href?: string }>;
}

export default function ComingSoonTreatmentPage({
  lang,
  treatmentName,
  description,
  useCases,
  breadcrumbPath,
}: ComingSoonTreatmentPageProps) {
  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        {/* Breadcrumb Navigation */}
        <nav className="text-sm text-gray-600 mb-4 flex items-center flex-wrap">
          {breadcrumbPath.map((item, index) => (
            <React.Fragment key={index}>
              {item.href ? (
                <Link
                  href={item.href}
                  className={`hover:text-[#C7B78B] flex items-center ${item.name === 'Behandlungen' ? 'underline' : ''}`}
                >
                  {item.name === 'Home' ? (
                    <>
                      <Home className="w-4 h-4 mr-1" />
                      {item.name}
                    </>
                  ) : item.name === 'Behandlungen' ? (
                    <>
                      <Syringe className="w-4 h-4 mr-1" />
                      {item.name}
                    </>
                  ) : (
                    item.name
                  )}
                </Link>
              ) : (
                <span className="text-[#7A4D32]">{item.name}</span>
              )}
              {index < breadcrumbPath.length - 1 && (
                <span className="mx-2 text-gray-400">&gt;</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Hero Section */}
        <section className="mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A4D32] mb-4">
              {treatmentName} in Bonn
            </h1>
            <h2 className="text-xl md:text-2xl text-[#C7B78B] font-semibold mb-2">
              Bald bei Bestofyou Aesthetics
            </h2>
            <p className="text-lg text-gray-700 mb-4">{description}</p>
            <div className="inline-block bg-[#7A4D32]/10 text-[#7A4D32] px-4 py-2 rounded-full text-sm font-medium">
              Eröffnung im September 2025
            </div>
          </div>
        </section>

        {/* Treatment Preview */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-[#C7B78B]/20">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-4">Über {treatmentName}</h3>
            <p className="text-gray-700 mb-6">
              {treatmentName} ist eine bewährte Behandlungsmethode für verschiedene ästhetische
              Anliegen.
            </p>

            <h4 className="text-lg font-medium text-[#7A4D32] mb-3">Häufige Anwendungsbereiche:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
              {useCases.map((useCase, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-[#C7B78B] rounded-full mr-3"></span>
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Behandlungsdetails - Coming Soon */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-[#E8DCC0] to-[#f9f6f0] rounded-lg p-8 text-center">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-4">
              Details zur Behandlung folgen zur Eröffnung
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">
              Vollständige Informationen zu Ablauf, Ergebnissen, Risiken und Nachsorge werden bei
              der Eröffnung unserer Klinik verfügbar sein. Unser erfahrenes Team wird Ihnen gerne
              alle Details persönlich erklären.
            </p>
          </div>
        </section>

        {/* Call to Action - Frühbucher Formular */}
        <section className="mb-12">
          <div className="bg-[#7A4D32] rounded-lg p-8 text-center text-white">
            <h3 className="text-2xl font-semibold mb-4">Sichern Sie sich Ihren Vorteil</h3>
            <p className="text-lg mb-6 opacity-90">
              Werden Sie Teil unserer exklusiven Frühbucher-Liste und erhalten Sie als Erste
              Informationen zu Eröffnungsangeboten und Terminen.
            </p>
            <Link
              href={`/${lang}/fruehbucher`}
              className="inline-block bg-[#C7B78B] text-[#7A4D32] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#C7B78B]/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              Frühbucher-Vorteil sichern
            </Link>
          </div>
        </section>

        {/* Placeholder Sections */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-[#7A4D32] mb-6 text-center">
            Weitere Inhalte folgen zur Eröffnung
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Vorher-Nachher-Bilder */}
            <div className="bg-gray-100 rounded-lg p-6 text-center">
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
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Vorher-Nachher-Bilder</h4>
              <p className="text-sm text-gray-600">Wird zur Eröffnung freigeschaltet</p>
            </div>

            {/* Unser Team */}
            <div className="bg-gray-100 rounded-lg p-6 text-center">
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
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Unser Team</h4>
              <p className="text-sm text-gray-600">Wird zur Eröffnung freigeschaltet</p>
            </div>

            {/* Patientenmeinungen */}
            <div className="bg-gray-100 rounded-lg p-6 text-center">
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
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <h4 className="font-semibold text-[#7A4D32] mb-2">Patientenmeinungen</h4>
              <p className="text-sm text-gray-600">Wird zur Eröffnung freigeschaltet</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
