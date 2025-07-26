import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function microBotoxPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Micro Botox' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Micro Botox"
      treatmentSlug="microbotox"
      categoryName="Botox"
      categorySlug="botox"
      description="Mikro-Botox für feine, natürliche Verjüngung und Hautverbesserung."
      useCases={[
        'Feine Falten',
        'Hautverjüngung',
        'Natürliche Ergebnisse',
        'Minimal-invasive Behandlung',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
