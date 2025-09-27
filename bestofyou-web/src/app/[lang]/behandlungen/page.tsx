import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';
import GenericTwoColumnSection from '@/components/GenericTwoColumnSection';
import { getBehandlungenOverviewPageData } from '@/types/page-data';

interface TreatmentsPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  // Get page data from model
  const pageData = getBehandlungenOverviewPageData();

  return (
    <>
      <GenericHeader
        topText={pageData.genericHeader.topText}
        mainTitle={pageData.genericHeader.mainTitle}
      />

      {pageData.genericTwoColumnSections.map((section, index) => (
        <GenericTwoColumnSection
          key={index}
          image={section.image}
          imagePosition={section.imagePosition}
          title={section.title}
          description={section.description}
          button={{
            text: section.button.text,
            href: section.button.href.replace('{lang}', lang || 'de'),
          }}
        />
      ))}
    </>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
