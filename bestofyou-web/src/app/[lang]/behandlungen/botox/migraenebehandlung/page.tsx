import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function migraeneBehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Botox®', href: `/${lang}/behandlungen/botox` },
    { name: 'Migraene Behandlung' },
  ];

  return (
    <ComingSoonTreatmentPage
      lang={lang}
      treatmentName="Migraene Behandlung"
      treatmentSlug="migraenebehandlung"
      categoryName="Botox®"
      categorySlug="botox"
      description="Therapeutische Botox®-Behandlung zur Linderung von Migräne und Spannungskopfschmerzen."
      useCases={[
        'Migräne',
        'Spannungskopfschmerzen',
        'Chronische Schmerzen',
        'Therapeutische Anwendung',
      ]}
      breadcrumbPath={breadcrumbPath}
    />
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
