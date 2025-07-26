import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function bunnyLinesPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Bunny Lines' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Bunny Lines"
      treatmentSlug="bunnylines"
      categoryName="Botox"
      categorySlug="botox"
      description="Sanfte Behandlung der Nasenfalten für ein harmonisches und entspanntes Lächeln."
      useCases={['Nasenfalten', 'Lachfalten', 'Gesichtsentspannung', 'Natürliches Lächeln']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
