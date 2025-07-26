import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function mundwinkelAnhebenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Mundwinkel Anheben' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Mundwinkel Anheben"
      treatmentSlug="mundwinkelanheben"
      categoryName="Botox"
      categorySlug="botox"
      description="Lifting der Mundwinkel für einen freundlicheren, positiveren Gesichtsausdruck."
      useCases={[
        'Hängende Mundwinkel',
        'Freundlicher Ausdruck',
        'Gesichtsverjüngung',
        'Positive Ausstrahlung',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
