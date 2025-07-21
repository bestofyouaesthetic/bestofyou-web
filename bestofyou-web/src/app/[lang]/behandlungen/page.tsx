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
            <Link href={`/${lang}`} className="hover:text-[#C7B78B]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-[#7A4D32]">Behandlungen</span>
          </nav>
          
          <h1 className="text-4xl font-bold text-[#7A4D32] mb-4">Behandlungen</h1>
          <p className="text-lg text-gray-700 mb-8">
            Discover our comprehensive range of aesthetic treatments designed to enhance your natural beauty.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href={`/${lang}/behandlungen/botox`}
              className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Botox</h3>
              <p className="text-gray-600 mb-3">18 treatments available</p>
              <div className="text-sm text-gray-500">
                Bunnylines, Stirnfalten, Zornesfalte...
              </div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/hyaluron`}
              className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Hyaluron</h3>
              <p className="text-gray-600 mb-3">12 treatments available</p>
              <div className="text-sm text-gray-500">
                Lippenaufspritzen, Nasolabialfalte, Marionettenfalten...
              </div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/biostimulatoren`}
              className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Biostimulatoren</h3>
              <p className="text-gray-600 mb-3">6 treatments available</p>
              <div className="text-sm text-gray-500">
                Prpbehandlung, Profhilo, Sculptra...
              </div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/anti-aging`}
              className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Anti-Aging</h3>
              <p className="text-gray-600 mb-3">7 treatments available</p>
              <div className="text-sm text-gray-500">
                Fadenlifting, Halsstraffung, Handverjuengung...
              </div>
            </Link>
            <Link
              href={`/${lang}/behandlungen/bodyshaping`}
              className="block p-6 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-150"
            >
              <h3 className="text-xl font-semibold text-[#7A4D32] mb-2">Body Shaping</h3>
              <p className="text-gray-600 mb-3">3 treatments available</p>
              <div className="text-sm text-gray-500">
                Abnehmespritze, Lipolyse, Sculptrabody
              </div>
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