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
            <Link href={`/${lang}`} className="hover:text-[#C7B78B]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/${lang}/behandlungen`} className="hover:text-[#C7B78B]">
              Behandlungen
            </Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Hyaluron</span>
          </nav>

          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Hyaluron</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of hyaluron treatments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Link
            href={`/${lang}/behandlungen/hyaluron/hyaluronidase`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Hyaluronidase</h3>
            <p className="text-gray-600">
              Learn more about hyaluronidase treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/jawlinecontouring`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Jawline Contouring</h3>
            <p className="text-gray-600">
              Learn more about jawline contouring treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/kinnaufbau`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Kinnaufbau</h3>
            <p className="text-gray-600">Learn more about kinnaufbau treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/lippenaufspritzen`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Lippen Aufspritzen</h3>
            <p className="text-gray-600">
              Learn more about lippen aufspritzen treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/marionettenfalten`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Marionettenfalten</h3>
            <p className="text-gray-600">
              Learn more about marionettenfalten treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/mundfalten`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Mundfalten</h3>
            <p className="text-gray-600">Learn more about mundfalten treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/nasenkorrektur`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Nasenkorrektur</h3>
            <p className="text-gray-600">
              Learn more about nasenkorrektur treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/nasolabialfalte`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Nasolabialfalte</h3>
            <p className="text-gray-600">
              Learn more about nasolabialfalte treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/russianlipps`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Russian Lipps</h3>
            <p className="text-gray-600">
              Learn more about russian lipps treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/traenenrinne`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Traenenrinne</h3>
            <p className="text-gray-600">
              Learn more about traenenrinne treatment and its benefits.
            </p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/vlift`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">V Lift</h3>
            <p className="text-gray-600">Learn more about v lift treatment and its benefits.</p>
          </Link>
          <Link
            href={`/${lang}/behandlungen/hyaluron/wangenaufbau`}
            className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
          >
            <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Wangenaufbau</h3>
            <p className="text-gray-600">
              Learn more about wangenaufbau treatment and its benefits.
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
