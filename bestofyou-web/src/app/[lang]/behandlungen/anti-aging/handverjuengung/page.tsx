import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function handverjuengungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Handverjuengung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Handverjuengung"
      treatmentSlug="handverjuengung"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Handverjüngung für jugendliche, gepflegte Hände."
      useCases={['Handverjüngung', 'Jugendlichkeit', 'Pflege', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
