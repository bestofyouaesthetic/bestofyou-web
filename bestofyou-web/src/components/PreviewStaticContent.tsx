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
    <div className="min-h-screen flex flex-col relative">
      {/* Background container - kept for layout consistency */}
      <div className="absolute inset-0 overflow-hidden"></div>

      {/* Header with logo - forced LTR */}
      <header className="w-full fixed top-0 left-0 right-0 z-50 py-6 bg-white/90 backdrop-blur-sm">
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
            <div className="relative z-50">
              <PreviewLanguageSwitcher currentLang={lang} />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 pt-14 pb-8 flex flex-col items-center justify-center relative z-0">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-futura text-5xl md:text-7xl font-black text-brand-best mb-2">
            Best Of You
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-brand-aesthetic mb-2 tracking-widest uppercase">
            AESTHETIC
          </h2>
          <p className="text-xl text-gray-500 mb-8 font-medium">{t.comingSoon}</p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.description}</p>
          <p className="text-lg text-brand-face font-medium mb-12">{t.location}</p>

          {/* This is where the countdown will be rendered */}
          {children}

          <p className="text-lg text-gray-600 text-center mt-12">{t.launchDate}</p>
        </div>
      </main>
    </div>
  );
}
