import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function dekolleteVerjuengungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Dekollete Verjuengung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Dekollete Verjuengung"
      treatmentSlug="dekolleteverjuengung"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Dekolleté-Verjüngung für einen jugendlichen, gepflegten Brustbereich."
      useCases={['Dekolleté-Verjüngung', 'Jugendlichkeit', 'Pflege', 'Harmonisches Aussehen']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
