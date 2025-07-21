import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function hyaluronPage({ params }: CategoryPageProps) {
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
            <span className="text-[#7A4D32]">Hyaluron</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Hyaluron</h1>
          <p className="text-lg text-gray-700 mb-8">
            Explore our hyaluron treatments and find the perfect solution for your needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href={`/${lang}/behandlungen/hyaluron/hyaluronidase`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Hyaluronidase</h3>
              <p className="text-gray-600">Learn more about hyaluronidase treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/jawlinecontouring`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Jawlinecontouring</h3>
              <p className="text-gray-600">Learn more about jawlinecontouring treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/kinnaufbau`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Kinnaufbau</h3>
              <p className="text-gray-600">Learn more about kinnaufbau treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/lippenaufspritzen`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Lippenaufspritzen</h3>
              <p className="text-gray-600">Learn more about lippenaufspritzen treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/marionettenfalten`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Marionettenfalten</h3>
              <p className="text-gray-600">Learn more about marionettenfalten treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/mundfalten`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Mundfalten</h3>
              <p className="text-gray-600">Learn more about mundfalten treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/nasenkorrektur`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Nasenkorrektur</h3>
              <p className="text-gray-600">Learn more about nasenkorrektur treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/nasolabialfalte`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Nasolabialfalte</h3>
              <p className="text-gray-600">Learn more about nasolabialfalte treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/russianlipps`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Russianlipps</h3>
              <p className="text-gray-600">Learn more about russianlipps treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/traenenrinne`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Traenenrinne</h3>
              <p className="text-gray-600">Learn more about traenenrinne treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/vlift`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Vlift</h3>
              <p className="text-gray-600">Learn more about vlift treatment.</p>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron/wangenaufbau`}
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-lg font-semibold text-[#7A4D32] mb-2">Wangenaufbau</h3>
              <p className="text-gray-600">Learn more about wangenaufbau treatment.</p>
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