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

      {/* Header with logo - forced LTR */}
      <header className="w-full fixed top-0 left-0 right-0 z-10 py-6 pointer-events-none ltr-force">
        <div className="container mx-auto px-4">
          <div className="flex flex-row justify-between items-center">
            {/* Logo - forced to stay on the left */}
            <div className="pointer-events-auto ml-4">
              <img
                src="/logo_4.png"
                alt="BestOfYou Aesthetic Logo"
                width={180}
                height={180}
                className="h-32 w-auto"
                loading="eager"
              />
            </div>
            {/* Empty div to balance the flex layout */}
            <div className="w-32"></div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 pt-32 pb-8 flex flex-col md:flex-row items-center justify-center relative z-10 gap-8 md:gap-12">
        <div className="text-center max-w-3xl md:text-left md:flex-1">
          <h1 className="font-futura text-5xl md:text-7xl font-black text-black mb-2">
            Best Of You
          </h1>
          <h2 className="text-3xl md:text-4xl font-semibold text-gold-600 mb-2 tracking-widest uppercase">
            AESTHETIC
          </h2>
          <p className="text-xl text-gray-500 mb-8 font-medium">{t.comingSoon}</p>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.description}</p>
          <p className="text-lg text-gold-600 font-medium mb-12">{t.location}</p>

          {/* This is where the countdown will be rendered */}
          {children}

          <p className="text-lg text-gray-600 text-center lg:text-left mt-12">{t.launchDate}</p>
        </div>

        {/* Countdown Girl Image */}
        <div className="w-full max-w-xs md:max-w-md xl:max-w-xl flex-shrink-0">
          <img
            src="/countdown_girl2.webp"
            alt="Aesthetic Medicine"
            className="w-full h-auto rounded-lg shadow-lg transform transition-transform duration-300 hover:scale-105"
            loading="lazy"
          />
        </div>
      </main>
    </div>
  );
}
