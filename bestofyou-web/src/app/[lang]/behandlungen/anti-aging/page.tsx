import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function antiAgingPage({ params }: CategoryPageProps) {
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
            <span className="text-[#7A4D32]">Anti-Aging</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Anti-Aging</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of anti-aging treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/anti-aging/dekolleteverjuengung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Dekollete Verjuengung</h3>
            <p className="text-gray-600">
              Learn more about dekollete verjuengung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/fadenlifting`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Fadenlifting</h3>
            <p className="text-gray-600">
              Learn more about fadenlifting treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/halsstraffung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Halsstraffung</h3>
            <p className="text-gray-600">
              Learn more about halsstraffung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/handverjuengung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Handverjuengung</h3>
            <p className="text-gray-600">
              Learn more about handverjuengung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/mesotherapie`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Mesotherapie</h3>
            <p className="text-gray-600">
              Learn more about mesotherapie treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/prpbehandlungantiaging`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Prp Behandlung Anti Aging</h3>
            <p className="text-gray-600">
              Learn more about prp behandlung anti aging treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/anti-aging/sonnengeschaedigtehaut`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Sonnengeschaedigte Haut</h3>
            <p className="text-gray-600">
              Learn more about sonnengeschaedigte haut treatment and its benefits.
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
