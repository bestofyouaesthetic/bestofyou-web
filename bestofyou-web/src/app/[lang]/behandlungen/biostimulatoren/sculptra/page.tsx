import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sculptraPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Sculptra®' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Sculptra®"
      treatmentSlug="sculptra"
      categoryName="Biostimulatoren"
      categorySlug="biostimulatoren"
      description="Sculptra®-Behandlung für natürliche Kollagenstimulation und Gesichtsverjüngung."
      useCases={[
        'Kollagenstimulation',
        'Gesichtsverjüngung',
        'Natürliche Ergebnisse',
        'Langanhaltend',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
