import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function gummySmilePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Gummy Smile' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Gummy Smile"
      treatmentSlug="gummysmile"
      categoryName="Botox"
      categorySlug="botox"
      description="Korrektur des Zahnfleischlachens für ein ausgewogenes und selbstbewusstes Lächeln."
      useCases={[
        'Zahnfleischlachen',
        'Lächeln-Korrektur',
        'Harmonisches Lächeln',
        'Selbstbewusstsein',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
