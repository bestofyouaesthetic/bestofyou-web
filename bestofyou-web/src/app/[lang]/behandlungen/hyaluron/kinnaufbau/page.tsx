import React from 'react';
import ComingSoonTreatmentPage from '@/components/ComingSoonTreatmentPage';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function kinnaufbauPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return <ComingSoonTreatmentPage lang={lang} treatmentSlug="kinnaufbau" />;
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
