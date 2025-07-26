import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function prpBehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Prp Behandlung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Prp Behandlung"
      treatmentSlug="prpbehandlung"
      categoryName="Biostimulatoren"
      categorySlug="biostimulatoren"
      description="PRP-Behandlung mit körpereigenen Wachstumsfaktoren für natürliche Hautverjüngung."
      useCases={[
        'Hautverjüngung',
        'Körpereigene Faktoren',
        'Natürliche Behandlung',
        'Regeneration',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
