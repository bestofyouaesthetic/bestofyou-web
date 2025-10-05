import React from 'react';
import { Lang } from '@/types/translations';
import ContactForm from '@/components/ContactForm';

interface TerminBuchenPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: TerminBuchenPageProps) {
  await params; // Resolve params but don't use lang in metadata

  return {
    title: 'Termin buchen - Best of You Aesthetics Bonn',
    description:
      'Vereinbaren Sie Ihren Termin für ästhetische Behandlungen in Bonn. Professionelle Beratung und moderne Behandlungsmethoden bei Best of You Aesthetics.',
  };
}

export default async function TerminBuchenPage({ params }: TerminBuchenPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative border-0 outline-none bg-white w-full">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800 mb-6">
              Termin buchen
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-8">
              Vereinbaren Sie Ihren unverbindlichen Beratungstermin bei Best of You Aesthetics in
              Bonn. Unsere erfahrenen Ärzte beraten Sie individuell zu den für Sie geeigneten
              Behandlungsmöglichkeiten.
            </p>
          </div>
        </div>
      </section>

      {/* VIP Discount Section */}
      <section className="relative border-0 outline-none bg-gradient-to-br from-[#c7a97c] to-[#a6916b] w-full">
        <div className="container-content-y-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4">
                  <span className="text-3xl">💎</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-light text-white">
                  Frühbucher-Rabatt sichern
                </h2>
              </div>

              <p className="text-xl md:text-2xl text-white/90 mb-6 font-medium">
                Sichern Sie sich jetzt Ihren exklusiven Frühbucher-Rabatt von 20%!
              </p>

              <p className="text-lg text-white/80 mb-8 max-w-3xl mx-auto">
                Melden Sie sich für unsere VIP-Liste an und sichern Sie sich Ihren Rabatt für die
                erste Behandlung. Terminbuchungen werden bald verfügbar sein - seien Sie dabei!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`/${lang}#vip-form`}
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#c7a97c] font-medium rounded-lg hover:bg-white/90 transition-colors duration-200 text-lg"
                >
                  Jetzt VIP-Liste anmelden
                </a>
                <a
                  href="#appointment-form"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-medium rounded-lg hover:bg-white hover:text-[#c7a97c] transition-colors duration-200 text-lg"
                >
                  Beratungstermin anfragen
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="relative border-0 outline-none bg-gray-50 w-full">
        <div className="container-content-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <h2 className="text-3xl font-serif font-light text-gray-800 mb-6">
                Kontaktinformationen
              </h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Adresse</h3>
                    <p className="text-gray-600">
                      Best of You Aesthetics
                      <br />
                      Am Michaelshof 4A 3.OG
                      <br />
                      53177 Bonn
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Telefon</h3>
                    <p className="text-gray-600">Kommt bald</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">E-Mail</h3>
                    <p className="text-gray-600">
                      <a
                        href="mailto:info@bestofyou-aesthetic.de"
                        className="hover:text-[#c7a97c] transition-colors"
                      >
                        info@bestofyou-aesthetic.de
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-[#c7a97c] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-800 mb-2">Öffnungszeiten</h3>
                    <div className="text-gray-600 space-y-1">
                      <p>Nach Terminvereinbarung</p>
                      <p>(Wochenende im Soft Opening vor Ort)</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Appointment Booking Form */}
            <div id="appointment-form">
              <ContactForm lang={lang} title="Termin anfragen" />
            </div>
          </div>
        </div>
      </section>

      {/* Additional Information Section */}
      <section className="relative border-0 outline-none bg-white w-full">
        <div className="container-content-y-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-light text-gray-800 mb-6">
              Was Sie bei Ihrem Termin erwartet
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#c7a97c] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-800 mb-3">Unverbindliche Beratung</h3>
                <p className="text-gray-600">
                  Unsere erfahrenen Ärzte beraten Sie ausführlich über alle Behandlungsmöglichkeiten
                  ohne Verpflichtung.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#c7a97c] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-800 mb-3">Individuelle Behandlung</h3>
                <p className="text-gray-600">
                  Jede Behandlung wird auf Ihre persönlichen Bedürfnisse und Wünsche
                  maßgeschneidert.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-[#c7a97c] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-medium text-gray-800 mb-3">Moderne Methoden</h3>
                <p className="text-gray-600">
                  Wir verwenden die neuesten Technologien und bewährten Behandlungsmethoden für
                  optimale Ergebnisse.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
