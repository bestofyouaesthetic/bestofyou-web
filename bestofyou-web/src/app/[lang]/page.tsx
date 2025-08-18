import { getAvailableLanguages, isLang } from '@/types/translations';
import { notFound } from 'next/navigation';
import VipSubscribeForm from '@/components/VipSubscribeForm';
import MapSection from '@/components/MapSection';
import HeroSection from '@/components/HeroSection';
import TwoColumnLayout1 from '@/components/TwoColumnLayout1';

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
          bgColor="bg-gray-100"
          image={{
            src: '/home2.png',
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

      <TwoColumnLayout1
        title="Frühbucher-Rabatt sichern"
        rightComponent={<VipSubscribeForm lang={lang} />}
        className="bg-gray-50"
      />

      <MapSection lang={lang} className="bg-gray-100" />
    </div>
  );
}
