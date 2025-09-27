import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import StructuredData from '@/components/StructuredData';
import { getTreatmentCategoryPageData } from '@/types/page-data';

interface BotoxPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: BotoxPageProps) {
  await params; // Resolve params but don't use lang in metadata

  // Get page data for metadata
  const pageData = getTreatmentCategoryPageData('treatment_category_botox');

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
  await params; // Resolve params but don't use lang

  // Get page data from model
  const pageData = getTreatmentCategoryPageData('treatment_category_botox');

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

      <FlexibleTwoColumnLayout
        leftContent={
          <TreatmentCategoryShortInfo
            data={{
              betäubung: 'Lokalanästhesie',
              kosten: 'ab 120 €',
              behandlungsDauer: 'ca. 20 Minuten',
              ausfallzeit: 'keine',
              nachsorge: 'kein ausgiebiges Sonnenbaden direkt nach der Behandlung',
              arbeitsfähig: 'sofort',
            }}
          />
        }
        rightContent={
          <TextSection
            title="Über Botox® Behandlungen"
            text="Unsere Gesichtsmimik prägt unseren Alltag – wir lachen, runzeln die Stirn und genießen die Sonne. Diese natürlichen Bewegungen hinterlassen mit der Zeit ihre Spuren auf unserer Haut. Botox® bietet eine bewährte und sichere Methode, um Falten zu reduzieren und der Haut ein frisches, jugendliches Aussehen zu verleihen. Die Behandlung ist minimal-invasiv und zeigt bereits nach wenigen Tagen sichtbare Ergebnisse. Bei Best of You Ästhetik führen unsere erfahrenen Ärzte Botox® Behandlungen mit höchster Präzision durch. Wir verwenden ausschließlich hochwertige Präparate und passen jede Behandlung individuell an Ihre Bedürfnisse an."
          />
        }
        leftOrder="second"
        rightOrder="first"
        leftBorder={false}
        rightBorder={false}
      />
    </>
  );
}
