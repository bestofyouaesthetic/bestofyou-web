import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import MapSection from '@/components/MapSection';
import HeroSection from '@/components/HeroSection';
import TwoColumnLayout1 from '@/components/TwoColumnLayout1';
import AnimatedSection from '@/components/AnimatedSection';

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
    <div>
      <HeroSection
        bgColor="bg-gray-200"
        image={{
          src: '/homeGirlNew_cropped_more.webp',
          alt: 'Aesthetic medicine illustration',
        }}
        category="BEST OF YOU"
        title={
          <>
            Ihre Experten für
            <br />
            ästhetische
            <br />
            Behandlungen in
            <br />
            Bonn
          </>
        }
        description="Entdecken Sie unsere professionellen ästhetischen Behandlungen in Bonn. Unsere erfahrenen Ärzte bieten maßgeschneiderte Lösungen für natürliche, strahlende Ergebnisse."
      />

      {/* Category Sections */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 mb-4">Unsere Behandlungsbereiche</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Entdecken Sie unsere spezialisierten Behandlungsbereiche für natürliche, strahlende
              Ergebnisse
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Botox Section */}
            <AnimatedSection animation="bounceDown" delay={100} immediate={false}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox_2.webp"
                    alt="Botox Behandlungen"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Botox®</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Professionelle Faltenbehandlung für natürliche, strahlende Ergebnisse. Unsere
                    erfahrenen Ärzte bieten maßgeschneiderte Lösungen.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home&treatment=botox`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Beratung anfragen
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Hyaluron Section */}
            <AnimatedSection animation="bounceDown" delay={200} immediate={false}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/hyaluron/hyaluron_2.webp"
                    alt="Hyaluron Behandlungen"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Hyaluron</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Volumengebung und Konturierung für natürlich schöne Gesichtszüge. Hochwertige
                    Hyaluronsäure für optimale Ergebnisse.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home&treatment=hyaluron`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Beratung anfragen
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Anti-Aging Section */}
            <AnimatedSection animation="bounceDown" delay={300} immediate={false}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/anti-aging/anti-aging_2.webp"
                    alt="Anti-Aging Behandlungen"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Anti-Aging</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Ganzheitliche Verjüngungsbehandlungen für straffe, revitalisierte Haut.
                    Innovative Therapien für nachhaltige Ergebnisse.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home&treatment=anti-aging`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Beratung anfragen
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Biostimulatoren Section */}
            <AnimatedSection animation="bounceDown" delay={400} immediate={false}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/biostimulatoren/biostimulatoren_2.webp"
                    alt="Biostimulatoren Behandlungen"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Biostimulatoren</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Natürliche Kollagenstimulation für lang anhaltende Verjüngung. Moderne
                    Biostimulatoren für optimale Hautqualität.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home&treatment=biostimulatoren`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Beratung anfragen
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Bodyshaping Section */}
            <AnimatedSection animation="bounceDown" delay={500} immediate={false}>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src="https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/bodyshaping/bodyshaping_2.webp"
                    alt="Bodyshaping Behandlungen"
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Bodyshaping</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Konturierung und Straffung für eine perfekte Silhouette. Innovative Behandlungen
                    für Ihr Wohlbefinden.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home&treatment=bodyshaping`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Beratung anfragen
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Teaser Section */}
            <AnimatedSection animation="bounceDown" delay={600} immediate={false}>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="aspect-w-16 aspect-h-12">
                  <div className="w-full h-48 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center">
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
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-medium text-gray-900 mb-2">Persönliche Beratung</h3>
                  <p className="text-gray-600 mb-4 flex-grow">
                    Haben Sie Fragen zu unseren Behandlungen? Wir beraten Sie gerne persönlich und
                    individuell.
                  </p>
                  <a
                    href={`/${lang}/kontakt?source=home`}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gray-800 hover:bg-gray-700 transition-colors mt-auto w-fit"
                  >
                    Jetzt beraten lassen
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <AnimatedSection animation="bounceDown" delay={0} immediate={false}>
        <TwoColumnLayout1
          title="Frühbucher-Rabatt sichern"
          rightComponent={<VipSubscribeForm lang={lang} />}
          className="bg-gray-50"
        />
      </AnimatedSection>

      <AnimatedSection animation="bounceDown" delay={0} immediate={false}>
        <MapSection lang={lang} className="bg-gray-100" />
      </AnimatedSection>
    </div>
  );
}
