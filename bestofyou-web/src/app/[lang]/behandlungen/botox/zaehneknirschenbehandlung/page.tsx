import React from 'react';
import { Lang } from '@/types/translations';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';
import { getTreatmentPageData } from '@/data/treatment-pages';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function zaehneknirschenbehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('botox-zaehneknirschenbehandlung');

  if (!pageData) {
    throw new Error('Treatment page data not found');
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/downloaded/zaehneknirschenbehandlung_2.webp"
      imageAlt="Zähneknirschen Behandlung mit Botox®"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
