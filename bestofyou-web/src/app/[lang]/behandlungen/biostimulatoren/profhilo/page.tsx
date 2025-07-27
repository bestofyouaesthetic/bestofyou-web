import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function profhiloPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Biostimulatoren', href: `/${lang}/behandlungen/biostimulatoren` },
    { name: 'Profhilo®' },
  ];

  return (
    <ComingSoonTreatmentPage lang={lang} treatmentSlug="profhilo" breadcrumbPath={breadcrumbPath} />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
