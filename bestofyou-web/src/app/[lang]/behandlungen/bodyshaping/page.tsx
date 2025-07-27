import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from '@/components/Breadcrumb';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function bodyshapingPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'Body Shaping' },
  ];

  return (
    <div className="min-h-screen pt-16 md:pt-32 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <Breadcrumb items={breadcrumbPath} lang={lang} />

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Body Shaping</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of body shaping treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/bodyshaping/abnehmespritze`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Abnehmespritze</h3>
            <p className="text-gray-600">
              Learn more about abnehmespritze treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/bodyshaping/lipolyse`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Lipolyse</h3>
            <p className="text-gray-600">Learn more about lipolyse treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/bodyshaping/sculptrabody`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Sculptra® Body</h3>
            <p className="text-gray-600">
              Learn more about Sculptra® Body treatment and its benefits.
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
