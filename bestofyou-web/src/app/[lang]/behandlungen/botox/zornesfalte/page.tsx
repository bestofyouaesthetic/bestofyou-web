import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function zornesfaltePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Zornesfalte' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Zornesfalte"
      treatmentSlug="zornesfalte"
      categoryName="Botox"
      categorySlug="botox"
      description="Sanfte Behandlung der Zornesfalte zwischen den Augenbrauen für einen entspannten Ausdruck."
      useCases={['Zornesfalte', 'Glabella-Falten', 'Entspannung', 'Harmonischer Ausdruck']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
