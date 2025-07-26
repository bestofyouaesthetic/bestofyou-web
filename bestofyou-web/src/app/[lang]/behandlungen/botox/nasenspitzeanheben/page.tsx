import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function nasenspitzeAnhebenPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox', href: `/${lang}/behandlungen/botox` },
    { name: 'Nasenspitze Anheben' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Nasenspitze Anheben"
      treatmentSlug="nasenspitzeanheben"
      categoryName="Botox"
      categorySlug="botox"
      description="Subtile Anhebung der Nasenspitze für eine harmonische Nasenform."
      useCases={['Nasenspitze', 'Nasenformung', 'Harmonisches Profil', 'Natürliche Korrektur']}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
