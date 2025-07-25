import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface TreatmentsPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function TreatmentsPage({ params }: TreatmentsPageProps) {
  const { lang } = await params;

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href={`/${lang}`} className="hover:text-[#C7B78B]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Behandlungen</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Behandlungen</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of aesthetic treatments and procedures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/botox`}
            className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">Botox</h3>
            <p className="text-gray-600 mb-4">Explore our 14 botox treatments.</p>
            <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron`}
            className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">Hyaluron</h3>
            <p className="text-gray-600 mb-4">Explore our 12 hyaluron treatments.</p>
            <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren`}
            className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">Biostimulatoren</h3>
            <p className="text-gray-600 mb-4">Explore our 6 biostimulatoren treatments.</p>
            <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging`}
            className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">Anti-Aging</h3>
            <p className="text-gray-600 mb-4">Explore our 7 anti-aging treatments.</p>
            <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
          </Link>
          <Link
            href={`/${lang}/behandlungen/bodyshaping`}
            className="block p-8 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-2xl font-semibold text-[#7A4D32] mb-3">Body Shaping</h3>
            <p className="text-gray-600 mb-4">Explore our 3 body shaping treatments.</p>
            <div className="text-sm text-[#C7B78B] font-medium">View Treatments →</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
