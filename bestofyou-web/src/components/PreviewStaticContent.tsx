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
      {/* Background Images with Overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Left Side Girl */}
        <div 
          className="absolute top-10 left-0 w-1/3 h-1/2 bg-contain bg-no-repeat opacity-40"
          style={{
            backgroundImage: 'url(/bg_girl_brown.png)',
            backgroundPosition: 'left center',
            zIndex: 0,
          }}
        />
        
        {/* Right Side Girl */}
        <div 
          className="absolute top-10 right-0 w-1/3 h-1/2 bg-contain bg-no-repeat opacity-40"
          style={{
            backgroundImage: 'url(/bg_girl_blond.png)',
            backgroundPosition: 'right center',
            zIndex: 0,
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/20 to-transparent z-0" />
      </div>
      
      <main className="flex-1 container mx-auto px-4 pt-24 md:pt-16 pb-8 flex flex-col items-center justify-center relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Coming Soon Badge - Uses translations */}
          <div className="animate-pulse mb-6 inline-block bg-gradient-to-r from-gold-200 to-gold-100 text-gold-800 text-lg font-bold px-6 py-2 rounded-full shadow-md">
            {t.comingSoon}
          </div>

          <div className="mb-8 flex justify-center">
            <img
              src="/logo.png"
              alt="BestOfYou Aesthetic Logo"
              width={192}
              height={192}
              className="h-48 w-auto"
              loading="eager"
            />
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-6">{t.subtitle}</h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">{t.description}</p>

          {/* This is where the countdown will be rendered */}
          {children}

          <p className="text-lg text-gray-600 text-center mt-12">{t.launchDate}</p>
        </div>
      </main>
    </div>
  );
}
