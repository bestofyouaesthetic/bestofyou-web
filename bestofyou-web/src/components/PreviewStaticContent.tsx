import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';
import PreviewLanguageSwitcher from './PreviewLanguageSwitcher';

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
        <div className="container mx-auto px-4">
          {/* Text Content */}
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="font-futura text-5xl md:text-7xl font-black text-brand-best mb-2">
              Best Of You
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-brand-aesthetic mb-2 tracking-widest uppercase">
              AESTHETIC
            </h2>
            <p className="text-xl text-gray-500 mb-8 font-medium">{t.comingSoon}</p>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.description}</p>
            <p className="text-lg text-brand-face font-medium mb-8">{t.location}</p>
            <p className="text-lg text-gray-600">{t.launchDate}</p>
          </div>

          {/* Countdown Row */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-4xl">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
