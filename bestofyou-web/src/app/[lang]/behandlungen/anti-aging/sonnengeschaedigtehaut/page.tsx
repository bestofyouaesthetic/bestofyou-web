import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface TreatmentPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function sonnengeschaedigtehautPage({ params }: TreatmentPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href={`/${lang}`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <Link href={`/${lang}/behandlungen`} className="hover:text-[#C7B78B]">Behandlungen</Link>
            <span className="mx-2">/</span>
            <Link href={`/${lang}/behandlungen/anti-aging`} className="hover:text-[#C7B78B]">
              Anti-Aging
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Sonnengeschaedigtehaut</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Sonnengeschaedigtehaut</h1>
          <p className="text-lg text-gray-700">
            Detailed information about sonnengeschaedigtehaut treatment will be displayed here.
          </p>
        </div>
        
        <div className="prose prose-lg max-w-none">
          <h2>About Sonnengeschaedigtehaut</h2>
          <p>
            This page will contain comprehensive information about the sonnengeschaedigtehaut treatment,
            including procedure details, benefits, risks, and what to expect.
          </p>
          
          <h2>Treatment Process</h2>
          <p>
            Detailed explanation of the treatment process, duration, and recovery time.
          </p>
          
          <h2>Results</h2>
          <p>
            Information about expected results, timeline, and maintenance requirements.
          </p>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [
    { lang: 'de' },
    { lang: 'en' },
    { lang: 'ar' }
  ];
}