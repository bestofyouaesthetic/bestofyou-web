import { Lang } from '@/types/translations';
import HeroSection from '@/components/HeroSection';
import TextSection from '@/components/TextSection';
import TreatmentCategoryShortInfo from '@/components/TreatmentCategoryShortInfo';
import FlexibleTwoColumnLayout from '@/components/FlexibleTwoColumnLayout';
import SectionNavigator from '@/components/SectionNavigator';
import StructuredData from '@/components/StructuredData';
import BotoxTreatmentsList from '@/components/BotoxTreatmentsList';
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
        <section className="bg-gray-50 relative">
          <SectionNavigator
            sections={pageData.infoSections.map((section, index) => ({
              id: `section-${index}`,
              title: section.title,
            }))}
          />
          <div className="py-16">
            <div className="container-content">
              <div className="max-w-4xl mx-auto space-y-12">
                {pageData.infoSections.map((section, index) => (
                  <div
                    key={index}
                    id={`section-${index}`}
                    className="bg-white rounded-lg p-8 shadow-sm scroll-mt-80"
                  >
                    <h3 className="text-xl font-semibold text-gray-800 mb-4">{section.title}</h3>
                    {section.botoxTreatments ? (
                      <BotoxTreatmentsList
                        lang={lang || 'de'}
                        treatments={section.botoxTreatments}
                      />
                    ) : (
                      <p className="text-gray-700 leading-relaxed">{section.content}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
