import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function lippenAufspritzenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Lippen Aufspritzen' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Lippen Aufspritzen"
      treatmentSlug="lippenaufspritzen"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Natürlicher Lippenaufbau für vollere, definierte Lippen."
      useCases={['Lippenaufbau', 'Volumen', 'Definition', 'Natürliche Form']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
