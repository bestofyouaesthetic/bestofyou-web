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

  return <ComingSoonTreatmentPage lang={lang} treatmentSlug="nasenkorrektur" />;
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
