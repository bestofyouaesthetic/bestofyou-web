import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function lipolysePage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Body Shaping', href: `/${lang}/behandlungen/bodyshaping` },
    { name: 'Lipolyse' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Lipolyse"
      treatmentSlug="lipolyse"
      categoryName="Body Shaping"
      categorySlug="bodyshaping"
      description="Lipolyse-Behandlung für effektive Fettreduktion und Körperstraffung."
      useCases={['Fettreduktion', 'Körperstraffung', 'Effektive Behandlung', 'Natürliche Form']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
