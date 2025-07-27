import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function biostimulatorenPage({ params }: CategoryPageProps) {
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
            <Link href={`/${lang}/behandlungen`} className="hover:text-[#C7B78B]">
              Behandlungen
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Biostimulatoren</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Biostimulatoren</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of biostimulatoren treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/polynukleotide`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Polynukleotide</h3>
            <p className="text-gray-600">
              Learn more about polynukleotide treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/profhilo`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Profhilo®</h3>
            <p className="text-gray-600">Learn more about Profhilo® treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/prpbehandlung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Prp Behandlung</h3>
            <p className="text-gray-600">
              Learn more about prp behandlung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/radiesse`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Radiesse®</h3>
            <p className="text-gray-600">Learn more about Radiesse® treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/sculptra`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Sculptra®</h3>
            <p className="text-gray-600">Learn more about Sculptra® treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/biostimulatoren/skinbooster`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Skinbooster</h3>
            <p className="text-gray-600">
              Learn more about skinbooster treatment and its benefits.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
