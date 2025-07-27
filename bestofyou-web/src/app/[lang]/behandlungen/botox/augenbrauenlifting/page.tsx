import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function augenbrauenliftingPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox®', href: `/${lang}/behandlungen/botox` },
    { name: 'Augenbrauenlifting' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentSlug="augenbrauenlifting"
      breadcrumbPath={breadcrumbPath}
      treatmentImage="/augenbrownlifting_1.jpeg"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
