import React from 'react';
import { Lang } from '@/types/translations';
import GenericHeader from '@/components/GenericHeader';

interface TreatmentsPageProps {
  params: Promise<{
    lang?: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  await params; // Await params but don't destructure unused lang

  return (
    <div>
      <GenericHeader topText="BEST OF YOU" mainTitle="Schönheitsbehandlungen in Bonn" />
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
