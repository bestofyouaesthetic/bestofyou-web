import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from './Breadcrumb';
import { getTreatment, getCategory } from '@/data/treatments';

interface ComingSoonTreatmentPageProps {
  lang: Lang;
  treatmentSlug: string;
  breadcrumbPath: Array<{ name: string; href?: string }>;
  treatmentImage?: string;
}

export default function ComingSoonTreatmentPage({
  lang,
  treatmentSlug,
  breadcrumbPath,
  treatmentImage,
}: ComingSoonTreatmentPageProps) {
  const treatment = getTreatment(treatmentSlug);
  const category = treatment ? getCategory(treatment.categorySlug) : null;

  if (!treatment || !category) {
    return <div>Treatment not found</div>;
  }

  const treatmentData = treatment.translations[lang];
  const categoryData = category.translations[lang];

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbPath} />

        {/* Hero Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A4D32] mb-6">
              {treatmentData.name} in Bonn
            </h1>
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="text-xl md:text-2xl text-[#C7B78B] font-semibold">Bald bei</span>
              <div className="flex items-center">
                <Link href={`/${lang}`} className="focus:outline-none flex items-center">
                  {/* Text with custom color */}
                  <div className="flex flex-col justify-center mr-1">
                    <span className="text-[14px] md:text-[17px] lg:text-[19px] font-serif font-semibold text-[#7A4D32] leading-tight tracking-[0.058em] md:tracking-[0.05em]">
                      Best of You
                    </span>
                    <span className="text-[9px] md:text-[10px] lg:text-[12px] font-medium text-[#7A4D32] leading-tight tracking-[0.4em]">
                      AESTHETICS
                    </span>
                  </div>
                  {/* Logo SVG */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.svg"
                    alt="Best of You Aesthetic Logo"
                    className="h-20 md:h-24"
                    style={{ cursor: 'pointer' }}
                  />
                </Link>
              </div>
            </div>
            <p className="text-lg text-gray-700 mb-6">{treatmentData.description}</p>
            <div className="inline-block bg-[#7A4D32]/10 text-[#7A4D32] px-4 py-2 rounded-full text-sm font-medium">
              Eröffnung im September/Oktober 2025
            </div>
          </div>
        </section>

        {/* Visual Preview Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-[#f9f6f0] to-[#E8DCC0] rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-6 text-center">
              Behandlungsvorschau
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Before/After Comparison */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h4 className="text-lg font-medium text-[#7A4D32] mb-4 text-center">
                  Vorher & Nachher
                </h4>
                <div className="relative aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden">
                  {treatmentImage ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={treatmentImage}
                      alt={`${treatmentData.name} Behandlung`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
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
                        <p className="text-gray-600 font-medium">
                          Beispielbilder folgen zur Eröffnung
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                          Professionelle Vorher-Nachher-Dokumentation
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Treatment Process */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h4 className="text-lg font-medium text-[#7A4D32] mb-4 text-center">
                  Behandlungsablauf
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h5 className="font-medium text-[#7A4D32]">Beratung</h5>
                      <p className="text-sm text-gray-600">
                        Persönliche Beratung und Behandlungsplanung
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h5 className="font-medium text-[#7A4D32]">Behandlung</h5>
                      <p className="text-sm text-gray-600">
                        Professionelle Durchführung durch erfahrene Ärzte
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h5 className="font-medium text-[#7A4D32]">Nachsorge</h5>
                      <p className="text-sm text-gray-600">Umfassende Nachsorge und Follow-up</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Use Cases */}
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <h4 className="text-lg font-medium text-[#7A4D32] mb-4 text-center">
                Anwendungsbereiche
              </h4>
              <div className="flex flex-wrap justify-center gap-2">
                {treatmentData.useCases.map((useCase, index) => (
                  <span
                    key={index}
                    className="bg-[#7A4D32]/10 text-[#7A4D32] px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {useCase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-[#C7B78B] to-[#7A4D32] rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Bereit für Ihre Transformation?</h3>
            <p className="text-lg mb-6 opacity-90">
              Kontaktieren Sie uns für eine persönliche Beratung und erfahren Sie mehr über unsere
              Behandlungen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${lang}/fruehbucher`}
                className="bg-white text-[#7A4D32] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Frühbucher-Liste
              </Link>
              <Link
                href={`/${lang}/behandlungen/${treatment.categorySlug}`}
                className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#7A4D32] transition-colors"
              >
                Weitere {categoryData.name} Behandlungen
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
