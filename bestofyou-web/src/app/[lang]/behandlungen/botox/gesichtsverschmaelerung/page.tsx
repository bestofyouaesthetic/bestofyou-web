import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function gesichtsverschmaelerungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Gesichtsverschmaelerung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Gesichtsverschmaelerung"
      treatmentSlug="gesichtsverschmaelerung"
      categoryName="Botox"
      categorySlug="botox"
      description="Gezielte Gesichtsverschmälerung für eine elegante, definierte Gesichtsform."
      useCases={['Breites Gesicht', 'Kieferverschmälerung', 'Gesichtsformung', 'Definition']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
