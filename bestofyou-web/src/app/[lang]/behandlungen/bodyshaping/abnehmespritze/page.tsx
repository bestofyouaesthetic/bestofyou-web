import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function abnehmespritzePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Body Shaping', href: `/${lang}/behandlungen/bodyshaping` },
    { name: 'Abnehmespritze' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Abnehmespritze"
      treatmentSlug="abnehmespritze"
      categoryName="Body Shaping"
      categorySlug="bodyshaping"
      description="Professionelle Abnehmspritze für gezielte Fettreduktion und Körperformung."
      useCases={['Fettreduktion', 'Körperformung', 'Gezielte Behandlung', 'Natürliche Ergebnisse']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
