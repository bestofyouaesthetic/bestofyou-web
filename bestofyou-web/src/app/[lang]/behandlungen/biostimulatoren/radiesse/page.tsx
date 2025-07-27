import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function radiessePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Radiesse®' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Radiesse®"
      treatmentSlug="radiesse"
      categoryName="Biostimulatoren"
      categorySlug="biostimulatoren"
      description="Radiesse®-Behandlung für langanhaltende Volumenkorrektur und Hautstraffung."
      useCases={['Volumenkorrektur', 'Hautstraffung', 'Langanhaltend', 'Natürliche Form']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
