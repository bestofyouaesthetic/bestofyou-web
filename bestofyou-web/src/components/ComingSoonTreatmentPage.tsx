import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from './Breadcrumb';
import { getTreatment, getCategory } from '@/data/treatments';
import { treatmentPageTranslations } from '@/translations/treatment-page';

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
    return <div>{treatmentPageTranslations[lang]?.treatmentNotFound || 'Treatment not found'}</div>;
  }

  const treatmentData = treatment.translations[lang];
  const t = treatmentPageTranslations[lang] || treatmentPageTranslations.en;

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6 md:px-4">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbPath} lang={lang} />

        {/* Hero Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7A4D32] mb-6">
              {t.treat} {treatmentData.name} {t.with} {category.translations[lang].name}
            </h1>
            <div className="mb-4 flex items-center justify-center gap-3">
              <span className="text-xl md:text-2xl text-[#C7B78B] font-semibold">
                {t.comingSoon}
              </span>
              <div className="flex items-center">
                <Link href={`/${lang}`} className="focus:outline-none flex items-center" dir="ltr">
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
              {t.openingDate}
            </div>
          </div>
        </section>

        {/* Visual Preview Section */}
        <section className="mb-12">
          <div className="bg-gradient-to-br from-[#f9f6f0] to-[#E8DCC0] rounded-xl p-8">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-6 text-center">
              {t.treatmentPreview}
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Before/After Comparison */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h4 className="text-lg font-medium text-[#7A4D32] mb-4 text-center">
                  {t.beforeAfter}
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
                        <p className="text-gray-600 font-medium">{t.sampleImagesComingSoon}</p>
                        <p className="text-sm text-gray-500 mt-2">{t.professionalDocumentation}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Treatment Process */}
              <div className="bg-white rounded-lg p-6 shadow-lg">
                <h4 className="text-lg font-medium text-[#7A4D32] mb-4 text-center">
                  {t.treatmentProcess}
                </h4>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-bold mx-3 mt-0.5 flex-shrink-0">
                      1
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-[#7A4D32]">{t.consultationPlanning}</h5>
                      <p className="text-sm text-gray-600">{t.consultationDescription}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-bold mx-3 mt-0.5 flex-shrink-0">
                      2
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-[#7A4D32]">{t.treatment}</h5>
                      <p className="text-sm text-gray-600">{t.treatmentDescription}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-8 h-8 bg-[#C7B78B] rounded-full flex items-center justify-center text-white text-sm font-bold mx-3 mt-0.5 flex-shrink-0">
                      3
                    </div>
                    <div className="flex-1">
                      <h5 className="font-medium text-[#7A4D32]">{t.aftercare}</h5>
                      <p className="text-sm text-gray-600">{t.aftercareDescription}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-[#7A4D32] rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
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
                <h5 className="font-semibold text-[#7A4D32] mb-2">{t.experiencedDoctors}</h5>
                <p className="text-sm text-gray-600">{t.experiencedDoctorsDescription}</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-[#7A4D32] rounded-full mx-auto mb-3 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <h5 className="font-semibold text-[#7A4D32] mb-2">{t.individual}</h5>
                <p className="text-sm text-gray-600">{t.individualDescription}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Treatment Preview */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 border border-[#C7B78B]/20">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-4">
              {t.aboutTreatment} {treatmentData.name}
            </h3>
            <p className="text-gray-700 mb-6">
              {treatmentData.name} {t.treatmentDescriptionText}
            </p>

            <h4 className="text-lg font-medium text-[#7A4D32] mb-3">{t.commonApplications}</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
              {treatmentData.useCases.map((useCase, index) => (
                <li key={index} className="flex items-center text-gray-700" dir="ltr">
                  <span className="w-2 h-2 bg-[#C7B78B] rounded-full mr-3 flex-shrink-0"></span>
                  <span className="flex-1">{useCase}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Behandlungsdetails - Coming Soon */}
        <section className="mb-12">
          <div className="bg-gradient-to-r from-[#E8DCC0] to-[#f9f6f0] rounded-lg p-8 text-center">
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-4">
              {t.treatmentDetailsComingSoon}
            </h3>
            <p className="text-gray-700 max-w-2xl mx-auto">{t.treatmentDetailsDescription}</p>
          </div>
        </section>

        {/* Call to Action - Frühbucher Formular */}
        <section className="mb-12">
          <div className="bg-[#7A4D32] rounded-lg p-8 text-center text-white">
            <h3 className="text-2xl font-semibold mb-4">{t.exclusiveEarlyBirdAccess}</h3>
            <p className="text-lg mb-6 opacity-90">{t.earlyBirdBenefits}</p>
            <Link
              href={`/${lang}/fruehbucher`}
              className="inline-block bg-[#C7B78B] text-[#7A4D32] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#C7B78B]/90 transition-colors duration-200 shadow-lg hover:shadow-xl"
            >
              {t.becomeEarlyBird}
            </Link>
          </div>
        </section>

        {/* Placeholder Sections */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-[#7A4D32] mb-6 text-center">
            {t.moreContentComingSoon}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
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
              <h4 className="font-semibold text-[#7A4D32] mb-2">{t.ourTeam}</h4>
              <p className="text-sm text-gray-600">{t.teamComingSoon}</p>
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
              <h4 className="font-semibold text-[#7A4D32] mb-2">{t.patientReviews}</h4>
              <p className="text-sm text-gray-600">{t.reviewsComingSoon}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
