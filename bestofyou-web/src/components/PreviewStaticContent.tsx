/* eslint-disable @next/next/no-img-element */
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import VipSubscribeForm from './VipSubscribeForm';
import MapSection from './MapSection';

interface PreviewStaticContentProps {
  lang: Lang;
  children: React.ReactNode;
}

export function PreviewStaticContent({ lang, children }: PreviewStaticContentProps) {
  const t = previewTranslations[lang] || previewTranslations.en;

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 pt-48 md:pt-40 pb-8">
        <div className="max-w-6xl mx-auto px-6 md:px-4">
          {/* Two Column Section */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12 mb-12">
            {/* Left Column - Text Content */}
            <div className="w-full md:w-[60%] text-center md:text-left">
              <h1 className="font-serif text-4xl md:text-6xl font-bold text-[#683C27] mb-2">
                Best Of You
              </h1>
              <h2 className="text-2xl md:text-3xl font-normal text-[#683C27] mb-4 tracking-widest uppercase">
                AESTHETICS
              </h2>
              <p className="text-xl text-[#683C27] mb-6 font-medium">{t.comingSoon}</p>
              <p className="text-lg text-[#683C27] mb-6 leading-relaxed">{t.description}</p>
                            <p className="text-lg text-[#683C27] font-medium mb-4">{t.location}</p>
              <p className="text-lg text-[#683C27] mb-8">{t.launchDate}</p>
            </div>

            {/* Right Column - Image */}
            <div className="w-full md:w-[40%] flex items-center justify-center">
              <img
                src="/image.png"
                alt="Aesthetic medicine illustration"
                width={600}
                height={800}
                className="h-auto max-h-[80vh] w-auto object-contain rounded-lg shadow-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* Countdown Row */}
          <div className="w-full flex justify-center mb-16">
            <div className="w-full max-w-4xl">{children}</div>
          </div>

          {/* VIP List Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-[#E5D3AB] py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <VipSubscribeForm lang={lang} />
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-12 max-w-4xl mx-auto">
            <MapSection lang={lang} />
          </div>
        </div>
      </div>
    </div>
  );
}
