import { Metadata } from 'next';
import { getAvailableLanguages } from '@/types/translations';
import { Lang } from '@/types/translations';

export const generateStaticParams = async () => {
  return getAvailableLanguages().map(lang => ({
    lang,
  }));
};

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: 'BestOfYou Aesthetic',
    description: 'Coming Soon - BestOfYou Aesthetic',
  };
};

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Lang };
}) {
  const { lang } = params;
  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={dir}>
      <body className={isRTL ? 'font-sans-ar' : 'font-sans'}>{children}</body>
    </html>
  );
}
