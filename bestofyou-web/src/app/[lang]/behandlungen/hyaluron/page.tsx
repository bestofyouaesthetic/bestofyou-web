import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import StructuredData from '@/components/StructuredData';
import InfoSectionsWithNavigator from '@/components/InfoSectionsWithNavigator';
import { getTreatmentCategoryPageData } from '@/types/page-data';

interface HyaluronPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export async function generateMetadata({ params }: HyaluronPageProps) {
  await params; // Resolve params but don't use lang in metadata

  // Get page data for metadata
  const pageData = getTreatmentCategoryPageData('treatment_category_hyaluron');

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

export default async function HyaluronPage({ params }: HyaluronPageProps) {
  const { lang } = await params;

  // Get page data from model
  const pageData = getTreatmentCategoryPageData('treatment_category_hyaluron');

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
                anwendungsgebiete:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Anwendungsgebiete')?.value ||
                  '',
                behandlungsdauer:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Behandlungsdauer')?.value ||
                  '',
                betäubung:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Betäubung')?.value || '',
                nachsorge:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Nachsorge')?.value || '',
                gesellschaftsfähigkeit:
                  pageData.shortInfo.shortFacts.find(f => f.label === 'Gesellschaftsfähigkeit')
                    ?.value || '',
                kosten: pageData.shortInfo.shortFacts.find(f => f.label === 'Kosten')?.value || '',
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
          category="hyaluron"
        />
      )}
    </>
  );
}
