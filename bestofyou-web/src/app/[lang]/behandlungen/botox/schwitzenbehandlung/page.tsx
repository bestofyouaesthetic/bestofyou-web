import React from 'react';
import { Lang } from '@/types/translations';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';
import { getTreatmentPageData } from '@/data/treatment-pages';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function schwitzenbehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('botox-schwitzenbehandlung');

  if (!pageData) {
    throw new Error('Treatment page data not found');
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/downloaded/schwitzenbehandlung_2.webp"
      imageAlt="Schwitzenbehandlung mit Botox®"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
