import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import StructuredData from '@/components/StructuredData';
import { getPageData, PageData } from '@/types/page-data';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: BotoxPageProps) {
  await params; // Resolve params but don't use lang in metadata

  return {
    title: 'Botox® Behandlungen in Bonn - Best of You Ästhetik',
    description:
      'Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung.',
    openGraph: {
      title: 'Botox® Behandlungen in Bonn - Best of You Ästhetik',
      description:
        'Professionelle Botox® Behandlungen in Bonn bei Best of You Ästhetik. Erfahrene Ärzte, natürliche Ergebnisse, persönliche Beratung.',
      images: ['https://res.cloudinary.com/dxf2yr7ql/image/upload/behandlungen/botox/botox.webp'],
    },
  };
}

// Function to load page data from Cloudinary with fallback to mock data
async function loadPageDataFromCloudinary(): Promise<PageData> {
  try {
    // Use API base URL from environment variable - fallback to localhost for development
    const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

    const response = await fetch(
      `${apiBaseUrl}/.netlify/functions/load-page-data?uuid=${process.env.NEXT_PUBLIC_EDIT_UUID}&path=behandlungen/botox/page-data.json`,
      { cache: 'no-store' } // Ensure fresh data
    );

    if (response.ok) {
      const data = await response.json();
      return data;
    } else {
      // Fallback to mock data if Cloudinary data doesn't exist
      return await getPageData('treatment_page_botox');
    }
  } catch (error) {
    console.error('Error loading page data from Cloudinary:', error);
    // Fallback to mock data on error
    return await getPageData('treatment_page_botox');
  }
}

export default async function BotoxPage({ params }: BotoxPageProps) {
  const { lang } = await params;

  // Fetch page data from Cloudinary with fallback to mock data
  const pageData = await loadPageDataFromCloudinary();

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <HeroSection
        image={pageData.heroSection.image}
        category={pageData.heroSection.categoryBadge}
        title={<>Botox® Behandlungen in Bonn</>}
        description={pageData.heroSection.description}
      />

      <TextSection text="Botox® ist eine der beliebtesten und sichersten Behandlungen in der ästhetischen Medizin. Bei Best of You Ästhetik in Bonn bieten wir professionelle Botox® Behandlungen für Stirnfalten, Krähenfüße, Zornesfalten und weitere Anwendungen. Unsere erfahrenen Ärzte verwenden nur hochwertige Präparate und sorgen für natürliche, harmonische Ergebnisse. Jede Behandlung wird individuell auf Ihre Bedürfnisse abgestimmt." />

      <InteractiveTeaserSection
        lang={lang}
        type="vip"
        title="🎉 Exklusiv: Eröffnungsangebot - Bald verfügbar!"
        description="Seien Sie einer der Ersten und profitieren Sie von unserem besonderen Eröffnungsrabatt! Tragen Sie sich jetzt in unsere VIP-Liste ein und sichern Sie sich exklusive Vorteile bei der voraussichtlichen Eröffnung unserer Praxis."
        buttonText="VIP-LISTE BEITRETEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="primary"
        gradient={true}
        sourcePath="/behandlungen/botox"
      />

      <InteractiveTeaserSection
        lang={lang}
        type="contact"
        title="💬 Haben Sie Fragen oder Interesse?"
        description="Möchten Sie mehr über unsere Botox®-Behandlungen erfahren oder haben Sie spezielle Fragen? Kontaktieren Sie uns gerne – wir beraten Sie ausführlich und individuell zu Ihren Wünschen und Möglichkeiten."
        buttonText="KONTAKTFORMULAR ÖFFNEN"
        hideButtonText="FORMULAR AUSBLENDEN"
        buttonVariant="secondary"
        gradient={false}
      />
    </>
  );
}
