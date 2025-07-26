import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function mundfaltenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Mundfalten' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Mundfalten"
      treatmentSlug="mundfalten"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Professionelle Behandlung von Mundfalten für glatte, jugendliche Haut."
      useCases={['Mundfalten', 'Periorale Falten', 'Glatte Haut', 'Verjüngung']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
