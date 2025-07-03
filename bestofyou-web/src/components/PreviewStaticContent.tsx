import { Lang } from '@/types/translations';
import { previewTranslations } from '@/translations/preview';

interface PreviewStaticContentProps {
  lang: Lang;
  children: React.ReactNode;
}

export function PreviewStaticContent({ lang, children }: PreviewStaticContentProps) {
  const t = previewTranslations[lang] || previewTranslations.en;

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1 container mx-auto px-4 pt-24 pb-8 flex flex-col items-center justify-center">
        <div className="text-center max-w-3xl mx-auto">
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
