import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';

const mapSectionHeading: Record<Lang, string> = {
  de: 'Bald für Sie im Herzen von Bonn Godesberg',
  en: 'Coming soon to the heart of Bonn Godesberg',
  ar: 'قريباً في قلب بون جودسبرج',
};

interface MapSectionProps {
  lang: Lang;
}

export default function MapSection({ lang }: MapSectionProps) {
  const t = previewTranslations[lang] || previewTranslations.en;

  return (
    <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] py-16">
      <section className="w-full max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-[#7A4D32] mb-6 text-center">
          {mapSectionHeading[lang]}
        </h2>
        <div className="w-full h-[400px] rounded-2xl overflow-hidden shadow-md">
          <div id="google-maps-container" className="w-full h-full">
            <div className="flex items-center justify-center h-full bg-gray-100 text-gray-600">
              <p>{t.googleMapsLoading}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
