import React from 'react';
import Link from 'next/link';
import { Lang } from '@/types/translations';
import Breadcrumb from '@/components/Breadcrumb';

interface CategoryPageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function hyaluronPage({ params }: CategoryPageProps) {
  const { lang } = await params;

  const breadcrumbPath = [
    { name: 'Home', href: `/${lang}` },
    { name: 'Behandlungen', href: `/${lang}/behandlungen` },
    { name: 'hyaluron' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col bg-white">
      {/* Hero Section */}
      <div className="flex-1 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-4">
          {/* Header Section */}
          <div className="mb-12">
            <div className="pt-8 md:pt-12 pb-4">
              <Breadcrumb items={breadcrumbPath} lang={lang} />
            </div>

            <div className="mt-8">
              {/* Brand Name */}
              <div className="flex items-center mb-6">
                <div className="w-8 h-px bg-gray-800 mr-4"></div>
                <span className="text-sm font-medium text-gray-800 tracking-wide">HYALURON</span>
              </div>

              {/* Main Heading */}
              <div className="space-y-2 mb-8">
                <h1
                  className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-gray-800"
                  style={{ lineHeight: '1.3' }}
                >
                  Hyaluron
                  <br />
                  Behandlungen
                </h1>
              </div>

              <p className="text-lg text-gray-700 max-w-3xl">
                Entdecken Sie unser umfassendes Angebot an Hyaluron Behandlungen.
              </p>
            </div>
          </div>

          {/* Gold Gradient Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gradient-to-r from-[#f9f6f0] via-[#C7B78B] to-[#7A4D32] py-16 px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Link
                  href={`/${lang}/behandlungen/hyaluron/hyaluronidase`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Hyaluronidase
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Hyaluronidase Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/jawlinecontouring`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Jawline Contouring
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Jawline Contouring Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/kinnaufbau`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Kinnaufbau</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Kinnaufbau Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/lippenaufspritzen`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Lippen Aufspritzen
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Lippen Aufspritzen Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/marionettenfalten`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Marionettenfalten
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Marionettenfalten Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/mundfalten`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Mundfalten</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Mundfalten Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/nasenkorrektur`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Nasenkorrektur
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Nasenkorrektur Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/nasolabialfalte`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Nasolabialfalte
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Nasolabialfalte Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/russianlipps`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">
                    Russian Lipps
                  </h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Russian Lipps Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/traenenrinne`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Traenenrinne</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Tränenrinne Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/vlift`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">V Lift</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die V Lift Behandlung und ihre Vorteile.
                  </p>
                </Link>
                <Link
                  href={`/${lang}/behandlungen/hyaluron/wangenaufbau`}
                  className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 border border-gray-200 hover:border-[#C7B78B]"
                >
                  <h3 className="text-xl font-serif font-light text-gray-800 mb-2">Wangenaufbau</h3>
                  <p className="text-gray-600">
                    Erfahren Sie mehr über die Wangenaufbau Behandlung und ihre Vorteile.
                  </p>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
  return [{ lang: 'de' }, { lang: 'en' }, { lang: 'ar' }];
}
