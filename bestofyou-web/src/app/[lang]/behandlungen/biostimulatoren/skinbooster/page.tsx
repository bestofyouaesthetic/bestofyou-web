import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function skinboosterPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Skinbooster' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Skinbooster"
      treatmentSlug="skinbooster"
      categoryName="Biostimulatoren"
      categorySlug="biostimulatoren"
      description="Skinbooster-Behandlung für intensive Hautfeuchtigkeit und natürliche Verjüngung."
      useCases={['Hautfeuchtigkeit', 'Verjüngung', 'Intensive Pflege', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
