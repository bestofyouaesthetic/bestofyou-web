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
  const isRTL = lang === 'ar';

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Main Content */}
      <div className="flex-1 pt-20 md:pt-40 pb-8">
        <div className="max-w-6xl mx-auto px-6 md:px-4">
          {/* Two Column Section */}
          <div className="flex flex-col md:flex-row items-start gap-4 md:gap-12 mb-12">
            {/* Left Column - Text Content */}
            <div
              className={`w-full md:w-[60%] text-left h-full min-h-[60vh] flex flex-col`}
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {/* Framed Title Section */}
              <div className="relative mb-8">
                <div className="bg-gradient-to-br from-[#2C1810]/90 via-[#683C27]/90 to-[#8B4513]/90 p-8 md:p-12 shadow-2xl transform transition-all duration-700 hover:scale-105 animate-fade-in-up">
                  <div className="flex items-center justify-center md:justify-start space-x-6">
                    <div className="flex flex-col justify-center space-y-2">
                      <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-[0.05em] animate-slide-in-left">
                        Best Of You
                      </h1>
                      <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-white leading-tight tracking-[0.4em] md:tracking-[0.55em] uppercase animate-slide-in-right">
                        AESTHETICS
                      </h2>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 border-2 border-white/20 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-4 left-4 w-8 h-8 border border-white/30 rounded-full animate-bounce"></div>
                </div>
              </div>

              {/* Content below the frame */}
              <div
                className={`space-y-6 animate-fade-in-up-delayed flex flex-col justify-center ${isRTL ? 'text-right' : 'text-left'}`}
                dir={isRTL ? 'rtl' : 'ltr'}
              >
                <p className="text-xl text-[#683C27] font-medium">{t.comingSoon}</p>
                <p className="text-lg text-[#683C27] leading-relaxed">{t.description}</p>
                <p className="text-lg text-[#683C27] font-medium">{t.location}</p>
                <p className="text-lg text-[#683C27]">{t.launchDate}</p>
              </div>
            </div>

            {/* Right Column - Image */}
            <div className="w-full md:w-[40%] flex items-start justify-center animate-slide-in-right">
              <img
                src="/countdown_girl2-removebg-preview.webp"
                alt="Aesthetic medicine illustration"
                width={600}
                height={800}
                className="h-auto max-h-[60vh] w-[300%] object-contain"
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
