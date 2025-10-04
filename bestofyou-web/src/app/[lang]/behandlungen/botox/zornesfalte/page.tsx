import React from 'react';
import { Lang } from '@/types/translations';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';
import { getTreatmentPageData } from '@/data/treatment-pages';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function ZornesfaltePage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('botox-zornesfalte');

  if (!pageData) {
    throw new Error('Treatment page data not found');
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/zornesfalte_2.webp"
      imageAlt="Zornesfalte Behandlung mit Botox®"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
