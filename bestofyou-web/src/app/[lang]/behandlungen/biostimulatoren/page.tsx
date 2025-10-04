import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import StructuredData from '@/components/StructuredData';
import InfoSectionsWithNavigator from '@/components/InfoSectionsWithNavigator';
import { getTreatmentCategoryPageData } from '@/types/page-data';

interface BiostimulatorenPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: BiostimulatorenPageProps) {
  await params; // Resolve params but don't use lang in metadata

  // Get page data for metadata
  const pageData = getTreatmentCategoryPageData('treatment_category_biostimulatoren');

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

export default async function BiostimulatorenPage({ params }: BiostimulatorenPageProps) {
  const { lang } = await params;

  // Get page data from model
  const pageData = getTreatmentCategoryPageData('treatment_category_biostimulatoren');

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

      {pageData.shortInfo && pageData.introduction && (
        <FlexibleTwoColumnLayout
          leftContent={
            <TreatmentCategoryShortInfo
              data={{
                betäubung:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Betäubung')?.value || '',
                kosten: pageData.shortInfo.shortFacts.find(f => f.label === 'Kosten')?.value || '',
                behandlungsDauer:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Behandlungs-Dauer')?.value ||
                  '',
                ausfallzeit:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Ausfallzeit')?.value || '',
                nachsorge:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Nachsorge')?.value || '',
                arbeitsfähig:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Arbeitsfähig')?.value || '',
              }}
            />
          }
          rightContent={
            <TextSection title={pageData.introduction.title} text={pageData.introduction.text} />
          }
          leftOrder="second"
          rightOrder="first"
          leftBorder={false}
          rightBorder={false}
        />
      )}

      {pageData.infoSections && (
        <InfoSectionsWithNavigator
          sections={pageData.infoSections}
          lang={lang || 'de'}
          category="biostimulatoren"
        />
      )}
    </>
  );
}
