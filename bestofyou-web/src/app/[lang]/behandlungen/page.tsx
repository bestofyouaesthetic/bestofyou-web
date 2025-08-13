import React from 'react';
import { Lang } from '@/types/translations';

interface TreatmentsPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  return (
    <div>
      {/* Page content will be built using components */}
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
