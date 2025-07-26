import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function nasenkorrekturPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Hyaluron', href: `/${lang}/behandlungen/hyaluron` },
    { name: 'Nasenkorrektur' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Nasenkorrektur"
      treatmentSlug="nasenkorrektur"
      categoryName="Hyaluron"
      categorySlug="hyaluron"
      description="Subtile Nasenkorrektur ohne Operation für eine harmonische Nasenform."
      useCases={['Nasenkorrektur', 'Nasenform', 'Harmonie', 'Non-surgical']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
