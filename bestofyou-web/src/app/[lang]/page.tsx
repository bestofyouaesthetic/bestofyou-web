import { type Lang } from '@/types/translations';
import { t } from '@/types/translations';
import { homeTranslations } from '@/translations/home';

// This function tells Next.js which paths to pre-render at build time
export async function generateStaticParams() {
  const { getAvailableLanguages } = await import('@/types/translations');
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
}

type Props = {
  params: Promise<{ lang: Lang }>;
};

export default async function Page({ params }: Props) {
  const { lang } = await params;

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
          {t('welcome', lang, homeTranslations)} BestOfYou Ästhetik
        </h1>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent mb-8">
          {t('tagline', lang, homeTranslations)}
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
          {t('description', lang, homeTranslations)}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`/${lang}/services`}
            className="px-6 py-3 bg-rose-600 text-white font-medium rounded-lg hover:bg-rose-700 transition-colors duration-200"
          >
            {t('ourServices', lang, homeTranslations)}
          </a>
          <a
            href={`/${lang}/contact`}
            className="px-6 py-3 bg-white text-rose-600 border border-rose-600 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            {t('contactUs', lang, homeTranslations)}
          </a>
          <a
            href={`/${lang}/appointment`}
            className="px-6 py-3 bg-rose-600 text-white font-medium rounded-lg hover:bg-rose-700 transition-colors duration-200"
          >
            {t('cta', lang, homeTranslations)}
          </a>
        </div>
      </div>
    </div>
  );
}
