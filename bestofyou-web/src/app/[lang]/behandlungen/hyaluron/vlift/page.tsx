import React from 'react';
import { Lang } from '@/types/translations';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';
import { getTreatmentPageData } from '@/data/treatment-pages';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function vliftPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('hyaluron-vlift');

  if (!pageData) {
    throw new Error('Treatment page data not found');
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/downloaded/vlift_2.webp"
      imageAlt="V-Lift mit Hyaluron"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
