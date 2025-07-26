import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function halsstraffungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Anti-Aging', href: `/${lang}/behandlungen/anti-aging` },
    { name: 'Halsstraffung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Halsstraffung"
      treatmentSlug="halsstraffung"
      categoryName="Anti-Aging"
      categorySlug="anti-aging"
      description="Professionelle Halsstraffung für einen jugendlichen, definierten Halsbereich."
      useCases={['Halsstraffung', 'Jugendlichkeit', 'Definition', 'Harmonisches Profil']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
