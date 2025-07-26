import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function prpBehandlungAntiAgingPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Prp Behandlung Anti Aging' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Prp Behandlung Anti Aging"
      treatmentSlug="prpbehandlungantiaging"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="PRP-Anti-Aging-Behandlung für natürliche Hautverjüngung und -regeneration."
      useCases={['Anti-Aging', 'Hautverjüngung', 'Regeneration', 'Natürliche Behandlung']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
