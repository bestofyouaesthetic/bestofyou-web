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
      treatmentName="Augenbrauenlifting"
      treatmentSlug="augenbrauenlifting"
      categoryName="Botox®"
      categorySlug="botox"
      description="Professionelles Augenbrauenlifting für einen wachen, frischen Blick und natürliche Gesichtsverjüngung."
      useCases={[
        'Hängende Augenbrauen',
        'Müder Blick',
        'Gesichtsverjüngung',
        'Natürliche Aufrichtung',
      ]}
      breadcrumbPath={breadcrumbPath}
      treatmentImage="/augenbrownlifting_1.jpeg"
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
