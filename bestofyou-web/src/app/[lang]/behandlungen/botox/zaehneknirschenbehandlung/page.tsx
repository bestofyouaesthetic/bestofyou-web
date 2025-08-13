import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function zaehneknirschenBehandlungPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return <ComingSoonTreatmentPage lang={lang} treatmentSlug="zaehneknirschenbehandlung" />;
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
