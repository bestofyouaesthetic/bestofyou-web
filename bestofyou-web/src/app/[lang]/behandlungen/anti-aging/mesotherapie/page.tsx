import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function mesotherapiePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Mesotherapie' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Mesotherapie"
      treatmentSlug="mesotherapie"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Mesotherapie für intensive Hautpflege und natürliche Verjüngung."
      useCases={['Hautpflege', 'Verjüngung', 'Intensive Behandlung', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
