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
            <Link href={`/${lang}`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <Link href={`/${lang}/behandlungen`} className="hover:text-[#C7B78B]">Behandlungen</Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Botox</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Botox</h1>
          <p className="text-lg text-gray-700 mb-8">
            Explore our botox treatments and find the perfect solution for your needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href={`/${lang}/behandlungen/botox/augenbrauenlifting`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Augenbrauenlifting</h3>
              <p className="text-gray-600">Learn more about augenbrauenlifting treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/bunnylines`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Bunnylines</h3>
              <p className="text-gray-600">Learn more about bunnylines treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/gesichtsverschmaelerung`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Gesichtsverschmaelerung</h3>
              <p className="text-gray-600">Learn more about gesichtsverschmaelerung treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/gummysmile`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Gummysmile</h3>
              <p className="text-gray-600">Learn more about gummysmile treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/halsfalten`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Halsfalten</h3>
              <p className="text-gray-600">Learn more about halsfalten treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/hyperhidrose`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Hyperhidrose</h3>
              <p className="text-gray-600">Learn more about hyperhidrose treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/kraehenfuesse`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Kraehenfuesse</h3>
              <p className="text-gray-600">Learn more about kraehenfuesse treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/lipflip`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Lipflip</h3>
              <p className="text-gray-600">Learn more about lipflip treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/masseter`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Masseter</h3>
              <p className="text-gray-600">Learn more about masseter treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/microbotox`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Microbotox</h3>
              <p className="text-gray-600">Learn more about microbotox treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/migraene`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Migraene</h3>
              <p className="text-gray-600">Learn more about migraene treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/migraenebehandlung`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Migraenebehandlung</h3>
              <p className="text-gray-600">Learn more about migraenebehandlung treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/mundwinkelanheben`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Mundwinkelanheben</h3>
              <p className="text-gray-600">Learn more about mundwinkelanheben treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/nasenspitzeanheben`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Nasenspitzeanheben</h3>
              <p className="text-gray-600">Learn more about nasenspitzeanheben treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/schwitzenbehandlung`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Schwitzenbehandlung</h3>
              <p className="text-gray-600">Learn more about schwitzenbehandlung treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/stirnfalten`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Stirnfalten</h3>
              <p className="text-gray-600">Learn more about stirnfalten treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/zaehneknirschenbehandlung`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Zaehneknirschenbehandlung</h3>
              <p className="text-gray-600">Learn more about zaehneknirschenbehandlung treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/botox/zornesfalte`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Zornesfalte</h3>
              <p className="text-gray-600">Learn more about zornesfalte treatment.</p>
            </Link>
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