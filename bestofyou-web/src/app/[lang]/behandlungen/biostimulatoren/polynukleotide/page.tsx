import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function polynukleotidePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Polynukleotide' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Polynukleotide"
      treatmentSlug="polynukleotide"
      categoryName="Biostimulatoren"
      categorySlug="biostimulatoren"
      description="Innovative Polynukleotid-Behandlung für natürliche Hautregeneration und -verjüngung."
      useCases={['Hautregeneration', 'Verjüngung', 'Innovative Technik', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
