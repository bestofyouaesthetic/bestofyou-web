import React from 'react';
import { Lang } from '@/types/translations';
import { getTreatmentPageData } from '@/data/treatment-pages';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sculptrabodyPage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('bodyshaping-sculptrabody');

  if (!pageData) {
    return <div>Treatment page data not found</div>;
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/sculptrabody_1.webp"
      imageAlt="Sculptra Body"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
