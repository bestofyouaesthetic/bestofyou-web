import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';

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

      {/* Header with logo and language switcher */}
      <header className="w-full fixed top-0 left-0 right-0 z-20 py-6">
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="ml-4">
            <img
              src="/logo-nobg.png"
              alt="BestOfYou Aesthetic Logo"
              width={180}
              height={180}
              className="h-32 w-auto"
              loading="eager"
            />
          </div>
          {/* Language Switcher will be positioned here by PreviewContent */}
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 pt-32 pb-8 flex flex-col items-center justify-center relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-futura text-5xl md:text-7xl font-black text-black mb-2">
            Best Of You
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gold-600 mb-8 tracking-widest uppercase">
            AESTHETIC
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">{t.description}</p>

          {/* This is where the countdown will be rendered */}
          {children}

          <p className="text-lg text-gray-600 text-center mt-12">{t.launchDate}</p>
        </div>
      </main>
    </div>
  );
}
