import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import MapSection from '@/components/MapSection';
import HeroSection from '@/components/HeroSection';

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
      {/* Hero Section */}
      <HeroSection
        image={{
          src: '/countdown_girl2-removebg-preview.webp',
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
        cta={{
          href: `/${lang}/behandlungen`,
          text: 'LEISTUNGEN',
        }}
      />

      {/* VIP List Section */}
      <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Two Column VIP Section - Mirroring the hero section */}
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            {/* Left Column - Title */}
            <div className="w-full md:w-1/2 text-center md:text-left h-full flex flex-col justify-center">
              <h2 className="text-3xl md:text-4xl font-serif font-light text-gray-800 mb-4">
                Frühbucher-Rabatt sichern
              </h2>
            </div>

            {/* Right Column - Form */}
            <div className="w-full md:w-1/2">
              <VipSubscribeForm lang={lang} />
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mt-12 max-w-4xl mx-auto">
        <MapSection lang={lang} />
      </div>
    </div>
  );
}
