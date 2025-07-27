import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sculptraBodyPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Body Shaping', href: `/${lang}/behandlungen/bodyshaping` },
    { name: 'Sculptra® Body' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Sculptra® Body"
      treatmentSlug="sculptrabody"
      categoryName="Body Shaping"
      categorySlug="bodyshaping"
      description="Sculptra® Body für natürliche Körperformung und -straffung."
      useCases={['Körperformung', 'Straffung', 'Natürliche Ergebnisse', 'Langanhaltend']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
