import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function lipFlipPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Lip Flip' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Lip Flip"
      treatmentSlug="lipflip"
      categoryName="Botox"
      categorySlug="botox"
      description="Subtile Lippenkorrektur für ein volleres, definiertes Lächeln ohne Volumen."
      useCases={[
        'Lippenformung',
        'Lächeln-Definition',
        'Natürliche Lippen',
        'Harmonisches Gesicht',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
