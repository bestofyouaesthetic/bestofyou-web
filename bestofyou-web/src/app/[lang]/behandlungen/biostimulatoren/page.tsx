import React from 'react';
import { Lang } from '@/types/translations';

interface BiostimulatorenPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function BiostimulatorenPage({ params }: BiostimulatorenPageProps) {
  await params; // Await params but don't destructure unused lang

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Biostimulatoren Treatments</h1>
        <p className="text-lg text-gray-600">Content coming soon...</p>
      </div>
    </div>
  );
}
