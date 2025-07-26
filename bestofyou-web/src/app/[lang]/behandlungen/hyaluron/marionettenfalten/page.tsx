import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function marionettenfaltenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Marionettenfalten' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Marionettenfalten"
      treatmentSlug="marionettenfalten"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Sanfte Behandlung der Marionettenfalten für einen positiveren Gesichtsausdruck."
      useCases={['Marionettenfalten', 'Mundwinkel', 'Positiver Ausdruck', 'Verjüngung']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
