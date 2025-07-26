import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function stirnfaltenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Stirnfalten' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Stirnfalten"
      treatmentSlug="stirnfalten"
      categoryName="Botox"
      categorySlug="botox"
      description="Professionelle Behandlung von Stirnfalten für einen entspannten, jugendlichen Ausdruck."
      useCases={['Stirnfalten', 'Zornesfalten', 'Entspannung', 'Jugendlicher Ausdruck']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
