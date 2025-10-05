import React from 'react';
import { Lang } from '@/types/translations';
import { getTreatmentPageData } from '@/data/treatment-pages';
import TreatmentPageLayout from '@/components/TreatmentPageLayout';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function abnehmespritzePage({ params }: TreatmentPageProps) {
  const { lang } = await params;
  const pageData = getTreatmentPageData('bodyshaping-abnehmespritze');

  if (!pageData) {
    return <div>Treatment page data not found</div>;
  }

  return (
    <TreatmentPageLayout
      lang={lang}
      pageData={pageData}
      imageSrc="/webp-gen/abnehmespritze_1.webp"
      imageAlt="Abnehmespritze"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
