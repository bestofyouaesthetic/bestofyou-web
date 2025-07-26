import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function fadenliftingPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Fadenlifting' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Fadenlifting"
      treatmentSlug="fadenlifting"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Fadenlifting für natürliche Gesichtsstraffung und -verjüngung."
      useCases={['Gesichtsstraffung', 'Verjüngung', 'Fadenlifting', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
