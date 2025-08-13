import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function botoxPage({ params }: CategoryPageProps) {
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
            <span className="text-[#7A4D32]">Botox</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Botox</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of botox treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/botox/augenbrauenlifting`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Augenbrauenlifting</h3>
            <p className="text-gray-600">
              Learn more about augenbrauenlifting treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/bunnylines`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Bunny Lines</h3>
            <p className="text-gray-600">
              Learn more about bunny lines treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/gesichtsverschmaelerung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Gesichtsverschmaelerung</h3>
            <p className="text-gray-600">
              Learn more about gesichtsverschmaelerung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/gummysmile`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Gummy Smile</h3>
            <p className="text-gray-600">
              Learn more about gummy smile treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/kraehenfuesse`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Kraehenfuesse</h3>
            <p className="text-gray-600">
              Learn more about kraehenfuesse treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/lipflip`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Lip Flip</h3>
            <p className="text-gray-600">Learn more about lip flip treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/microbotox`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Micro Botox</h3>
            <p className="text-gray-600">
              Learn more about micro botox treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/migraenebehandlung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Migraene Behandlung</h3>
            <p className="text-gray-600">
              Learn more about migraene behandlung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/mundwinkelanheben`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Mundwinkel Anheben</h3>
            <p className="text-gray-600">
              Learn more about mundwinkel anheben treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/nasenspitzeanheben`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Nasenspitze Anheben</h3>
            <p className="text-gray-600">
              Learn more about nasenspitze anheben treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/schwitzenbehandlung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Schwitzen Behandlung</h3>
            <p className="text-gray-600">
              Learn more about schwitzen behandlung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/stirnfalten`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Stirnfalten</h3>
            <p className="text-gray-600">
              Learn more about stirnfalten treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/zaehneknirschenbehandlung`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">
              Zaehneknirschen Behandlung
            </h3>
            <p className="text-gray-600">
              Learn more about zaehneknirschen behandlung treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/botox/zornesfalte`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Zornesfalte</h3>
            <p className="text-gray-600">
              Learn more about zornesfalte treatment and its benefits.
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
