import React from 'react';
import { Lang } from '@/types/translations';
import { getTreatmentPageData } from '@/data/treatment-pages';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function dekolleteverjuengungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('anti-aging-dekolleteverjuengung');

  if (!pageData) {
    return <div>Treatment page data not found</div>;
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/dekolleteverjuengung_2.webp"
      imageAlt="Dekolleté Verjüngung"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
