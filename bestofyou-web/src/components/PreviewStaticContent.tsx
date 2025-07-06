/* eslint-disable @next/next/no-img-element */
import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';
import VipSubscribeForm from './VipSubscribeForm';

interface PreviewStaticContentProps {
  lang: Lang;
  children: React.ReactNode;
}

export function PreviewStaticContent({ lang, children }: PreviewStaticContentProps) {
  const t = previewTranslations[lang] || previewTranslations.en;

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Fixed Header */}
      <header className="w-full fixed top-0 left-0 right-0 z-50 py-6 bg-[#f9f6f0] md:bg-transparent transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="flex flex-row justify-between items-center">
            {/* Logo */}
            <div>
              <img
                src="/logo_5.png"
                alt="BestOfYou Aesthetic Logo"
                width={180}
                height={180}
                className="h-28 w-auto"
                loading="eager"
              />
            </div>

            {/* Language Switcher */}
            <div className="relative">
              <PreviewLanguageSwitcher currentLang={lang} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 pt-40 md:pt-32 pb-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Two Column Section */}
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12 mb-12">
            {/* Left Column - Text Content */}
            <div className="w-full md:w-[45%] text-center md:text-left">
              <h1 className="font-futura text-5xl md:text-7xl font-black text-brand-best mb-2">
                Best Of You
              </h1>
              <h2 className="text-3xl md:text-4xl font-semibold text-brand-aesthetic mb-4 tracking-widest uppercase">
                AESTHETIC
              </h2>
              <p className="text-xl text-gray-500 mb-6 font-medium">{t.comingSoon}</p>
              <p className="text-lg text-gray-600 mb-6">{t.description}</p>
              <p className="text-lg text-brand-face font-medium mb-4">{t.location}</p>
              <p className="text-lg text-gray-600">{t.launchDate}</p>
            </div>

            {/* Right Column - Image */}
            <div className="w-full md:w-[55%] flex items-center justify-center">
              <img
                src="/countdown_girl2-removebg-preview.png"
                alt="Aesthetic medicine illustration"
                width={600}
                height={800}
                className="h-auto max-h-[65vh] w-auto object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Countdown Row */}
          <div className="w-full flex justify-center mb-16">
            <div className="w-full max-w-4xl">{children}</div>
          </div>

          {/* VIP List Section */}
          <div className="w-screen relative left-1/2 right-1/2 -mx-[50vw] bg-gray-50 py-16 px-4">
            <div className="max-w-4xl mx-auto">
              <VipSubscribeForm lang={lang} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
