import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import InteractiveTeaserSection from '@/components/InteractiveTeaserSection';
import StructuredData from '@/components/StructuredData';
import { getPageData } from '@/types/page-data';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: BotoxPageProps) {
  await params; // Resolve params but don't use lang in metadata

  // Get page data for metadata
  const pageData = getPageData('treatment_page_botox');

  return {
    title: `${pageData.heroSection.title} - Best of You Ästhetik`,
    description: pageData.heroSection.description,
    openGraph: {
      title: `${pageData.heroSection.title} - Best of You Ästhetik`,
      description: pageData.heroSection.description,
      images: [pageData.heroSection.image.src],
    },
  };
}

export default async function BotoxPage({ params }: BotoxPageProps) {
  const { lang } = await params;

  // Get page data from model
  const pageData = getPageData('treatment_page_botox');

  return (
    <>
      <StructuredData type="MedicalBusiness" data={{}} />
      <StructuredData type="Service" data={{}} />

      <HeroSection
        image={pageData.heroSection.image}
        categoryBadge={pageData.heroSection.categoryBadge}
        title={pageData.heroSection.title}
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
